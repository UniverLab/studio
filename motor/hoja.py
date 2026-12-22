import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1])); n=int(sys.argv[3]); w=int(sys.argv[4]); ims=[Image.open(f).convert('RGB') for f in fs]
h=round(w*ims[0].height/ims[0].width); S=Image.new('RGB',(n*(w+8),((len(ims)+n-1)//n)*(h+8)),(120,112,100))
for i,m in enumerate(ims): S.paste(m.resize((w,h),Image.LANCZOS),((i%n)*(w+8),(i//n)*(h+8)))
S.save(sys.argv[2],quality=90); print(len(ims),S.size)
