"""Bake two cylindrical cloud belts. Run with Python, numpy, scipy and Pillow."""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter, zoom
from PIL import Image

rng=np.random.default_rng(371)
W=4096
atlas=np.zeros((512,W,3),np.float32)

def cloud(angle,base,r,far=False):
    # An asymmetric tower, lateral banks and satellite wisps in a shallow volume.
    z,y,x=np.ogrid[-1:1:40j,-.55:1.85:120j,-2.6:2.6:260j]
    volume=np.zeros((40,120,260),np.float32)
    def puff(cx,cy,cz,size,aspect):
        d=((x-cx)/size)**2+((y-cy)/(size*aspect))**2+((z-cz)/(size*.73))**2
        np.maximum(volume,1-d,out=volume)
    peak=rng.uniform(-.62,.62)
    puff(0,.06,.04,1.68,.145)
    for u in np.linspace(-1.68,1.68,9):
        size=.29+.42*np.exp(-1.8*(u-peak)**2)+rng.uniform(-.07,.11)
        h=.46*size
        puff(u,h,rng.uniform(-.21,.21),size,rng.uniform(.79,1.12))
        for j in range(4):
            a=rng.uniform(0,np.pi)
            puff(u+np.cos(a)*size*.83,h+np.sin(a)*size*.78,rng.uniform(-.4,.42),size*rng.uniform(.23,.43),.94)
    for j in range(18):
        puff(rng.uniform(-2.21,2.21),rng.uniform(-.04,.19),rng.uniform(-.5,.5),rng.uniform(.09,.29),.58)
    envelope=np.clip(volume*7,0,1)
    for f,gain in [(4,.14),(10,.085),(20,.043)]:
        volume+=gain*zoom(rng.standard_normal((f,3*f,6*f),dtype=np.float32),(40/f,40/f,260/(6*f)),order=1)
    density=envelope*np.clip((volume-.31)*1.85,0,1)*np.clip((y+.23)*9,0,1)
    # Integrate transmittance toward lights on either side, then toward the eye.
    transmit=np.exp(-.44*np.cumsum(density,axis=0))
    weight=np.concatenate([np.ones_like(transmit[:1]),transmit[:-1]])-transmit
    def light(sign):
        depth=np.zeros_like(volume)
        for i in range(118,-1,-1):
            depth[:,i]=np.roll(depth[:,i+1]+density[:,i+1],-sign,axis=1)
        return np.sum(weight*(.75*np.exp(-.16*depth)+.25*np.exp(-.028*depth)),axis=0)
    tile=np.stack([light(-1),light(1),1-transmit[-1]],axis=-1)
    tile=zoom(gaussian_filter(tile,(.8,.8,0)),(r/50,r/50,1),order=1)
    h,w=tile.shape[:2]
    rows=round(base*W/(2*np.pi)-.55*r)+np.arange(h)
    cols=(round(W*(.5+angle/(2*np.pi)))-w//2+np.arange(w))%W
    valid=(rows>=0)&(rows<(124 if far else 379))
    idx=np.ix_(rows[valid]+(384 if far else 0),cols)
    atlas[idx]=tile[valid]+atlas[idx]*(1-tile[valid,:,2:])

for a,b,r in [(.14,.123,46),(.94,.189,58),(-.46,.22,65),(-.93,.077,35),
              (1.62,.093,47),(2.28,.243,76),(2.97,.097,45),(-2.65,.192,52),
              (-1.87,.115,58),(-1.33,.327,56),(.49,.44,41)]:
    cloud(a,b,r)
for a in np.linspace(-np.pi,np.pi,27,endpoint=False):
    cloud(a+rng.uniform(-.075,.075),rng.uniform(.016,.056),rng.uniform(14,31),True)
Image.fromarray(np.round(255*np.clip(atlas,0,1)).astype('uint8')).save(Path(__file__).with_name('cumulus.png'))
