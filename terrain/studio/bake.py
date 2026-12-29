"""blender -b -t 2 --python-exit-code 1 -P terrain/studio/bake.py"""
import sys, bpy, numpy as np, json, time
from pathlib import Path
base=Path('../studio-data')
raw=(base/'mesh.bin').read_bytes()
items=json.loads((base/'items.json').read_text())
arrays={}
offset=0
for obj in items:
 for k in ['pos','idx','matrices','colors']:
  if not obj.get(k):continue
  i,d,n=obj[k]
  a=np.frombuffer(raw,{'Float32Array':'<f4','Uint32Array':'<u4','Uint16Array':'<u2','Uint8Array':'u1'}[d],n,offset)
  offset+=a.nbytes
  obj[k]=a
assert offset==len(raw)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=20
scene.cycles.max_bounces=4
scene.cycles.diffuse_bounces=3
scene.cycles.use_denoising=False
scene.world=bpy.data.worlds.new('Skylight')
scene.world.color=(.47,.61,.83)
def material(name,color,emission=0):
 mat=bpy.data.materials.new(name)
 mat.use_nodes=True
 bs=mat.node_tree.nodes['Principled BSDF']
 bs.inputs['Base Color'].default_value=(*color,1)
 bs.inputs['Roughness'].default_value=.82
 bs.inputs['Emission Color'].default_value=(*color,1)
 bs.inputs['Emission Strength'].default_value=emission
 return mat
sun=bpy.data.lights.new('Morning','SUN')
sun.energy=5.35
sun.angle=.165
sun.color=(1,.78,.57)
lamp=bpy.data.objects.new('Sun',sun)
scene.collection.objects.link(lamp)
from mathutils import Vector
lamp.rotation_euler=Vector((-.996,-.09,-.6745)).to_track_quat('-Z','Y').to_euler()
def geometry(name,verts,faces):
 mesh=bpy.data.meshes.new(name)
 mesh.vertices.add(len(verts))
 mesh.vertices.foreach_set('co',np.ascontiguousarray(verts,dtype='f').ravel())
 mesh.loops.add(faces.size)
 mesh.loops.foreach_set('vertex_index',np.ascontiguousarray(faces,dtype='i').ravel())
 mesh.polygons.add(len(faces))
 mesh.polygons.foreach_set('loop_start',np.arange(len(faces),dtype='i')*faces.shape[1])
 mesh.update(calc_edges=True)
 ob=bpy.data.objects.new(name,mesh)
 scene.collection.objects.link(ob)
 return ob
def xyz(p):
 return np.stack([p[:,0],-p[:,2],p[:,1]],axis=1)
for i,item in enumerate(items):
 count=item['count']
 if not count:continue
 pos=item['pos'].reshape(-1,3)
 idx=item['idx'] if item['idx'] is not None else np.arange(len(pos))
 world=np.array(item['world']).reshape(4,4).T
 transforms=world@item['matrices'][:count*16].reshape(-1,4,4).transpose(0,2,1) if 'matrices' in item else world[None,:,:]
 verts=xyz((pos@transforms[:,:3,:3].transpose(0,2,1)+transforms[:,None,:3,3]).reshape(-1,3))
 faces=(idx[None,:]+np.arange(count)[:,None]*len(pos)).reshape(-1,3)
 color=item['mat']
 if 'colors' in item:color=item['colors'][:count*3].reshape(-1,3).mean(0)
 if item['ground']:
  color=(.26,.385,.084)
  ground=verts.copy(),faces.copy()
 else:
  # Weld nearby samples only in the diffuse bounce proxy, never the live model.
  grid=np.rint(verts*37).astype(np.int64)
  _,pick,ids=np.unique(grid[:,0]+grid[:,1]*2048+grid[:,2]*4194304,return_index=True,return_inverse=True)
  verts=verts[pick]
  faces=ids[faces]
  faces=faces[(faces[:,0]!=faces[:,1])&(faces[:,1]!=faces[:,2])&(faces[:,0]!=faces[:,2])]
 if len(faces)==0:continue
 ob=geometry(str(i),verts,faces)
 ob.data.materials.append(material('surface',color,min(2,max(item['emit']))))
print('Static triangles',sum(len(o.data.polygons) for o in scene.objects if o.type=='MESH'),flush=True)
# One UV atlas: terrain at the bottom, 32 downward facing slices above it.
# Cycles measures incoming bounced light independently of receiver albedo.
N=80
width=N*8
height=width+4*N
verts,faces=ground
uv=(verts[:,:2]+13)/26*[1,width/height]
verts=verts.copy()
verts[:,2]+=.006
polys=[faces]
points=[verts]
coords=[uv]
for layer in range(32):
 x,y=layer%8,layer//8
 z=(layer+.5)*.2-.4
 polys.append(np.array([[0,2,1],[0,3,2]])+len(verts)+layer*4)
 points.append(np.array([[-8,-8,z],[8,-8,z],[8,8,z],[-8,8,z]]))
 coords.append((np.array([[0,0],[1,0],[1,1],[0,1]])+[x,y+8])/[8,12])
faces=np.concatenate(polys)
target=geometry('Light atlas',np.concatenate(points),faces)
target.visible_shadow=False
target.visible_diffuse=False
target.visible_glossy=False
uvmap=target.data.uv_layers.new()
uvmap.data.foreach_set('uv',np.ascontiguousarray(np.concatenate(coords)[faces],dtype='f').ravel())
mat=material('Receiver',(1,1,1))
target.data.materials.append(mat)
node=mat.node_tree.nodes.new('ShaderNodeTexImage')
image=bpy.data.images.new('Bounce',width,height,float_buffer=True)
node.image=image
mat.node_tree.nodes.active=node
bpy.context.view_layer.objects.active=target
target.select_set(True)
print('Baking',flush=True)
if '--ao-only' not in sys.argv:
 bpy.ops.object.bake(type='DIFFUSE',pass_filter={'INDIRECT'},margin=0)
 pixels=np.empty(width*height*4,dtype='f')
 image.pixels.foreach_get(pixels)
 np.save(base/'atlas.npy',pixels.reshape(height,width,4)[:,:,:3])
 print('Levels',np.percentile(pixels.reshape(-1,4)[:,:3],[10,50,90,99,100]),flush=True)

# Bake local visibility separately so a large canopy doesn't blacken the path.
nodes=mat.node_tree.nodes
links=mat.node_tree.links
ao=nodes.new('ShaderNodeAmbientOcclusion')
ao.inputs['Distance'].default_value=.62
ao.samples=4
emit=nodes.new('ShaderNodeEmission')
links.new(ao.outputs['AO'],emit.inputs['Color'])
links.new(emit.outputs[0],nodes.get('Material Output').inputs['Surface'])
nodes.active=node
scene.cycles.samples=6
bpy.ops.object.bake(type='EMIT',margin=0)
image.pixels.foreach_get(pixels:=np.empty(width*height*4,dtype='f'))
visibility=pixels.reshape(height,width,4)[:width,:,0]
np.save(base/'visibility.npy',visibility)
print('Visibility',np.percentile(visibility,[0,10,50,90,100]),flush=True)
