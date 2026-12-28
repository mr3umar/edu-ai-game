"""Suppress Monte Carlo noise and pack the Cycles bake into a linear-data PNG."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
a=np.load('../studio-data/atlas.npy')
assert a.shape==(960,640,3) and np.isfinite(a).all()
ground=a[:640]
layers=a[640:].reshape(4,80,8,80,3).transpose(0,2,1,3,4).reshape(32,80,80,3)
for v in [ground,layers]:
 print('Raw',np.percentile(v,[0,10,50,90,99,100]))
 assert np.percentile(v,95)>.001
g=gaussian_filter(np.clip(ground,0,1.5),(1.45,1.45,0))
v=gaussian_filter(np.clip(layers,0,1.5),(.68,.76,.76,0))
a[:640]=g
a[640:]=v.reshape(4,8,80,80,3).transpose(0,2,1,3,4).reshape(320,640,3)
print('filtered',np.percentile(g,[10,50,90,99]),np.percentile(v,[10,50,90,99]))
Image.fromarray(np.round(255*np.sqrt(a/1.5)).astype('uint8')).save('terrain/studio/bounce.png',optimize=True)
