import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f=TTFont('InstrumentSerif-Regular.ttf'); gs=f.getGlyphSet(); cmap=f.getBestCmap(); hmtx=f['hmtx']
upm=f['head'].unitsPerEm; asc=f['hhea'].ascent
def glyph(ch,x,scale=1.0,y0=0):
    g=cmap[ord(ch)]; pen=SVGPathPen(gs); tp=TransformPen(pen,(scale,0,0,-scale,x,y0)); gs[g].draw(tp)
    return pen.getCommands(), hmtx[g][0]*scale
# condor wing in local coords (0..100 wide, 0..34 tall), drawn as left half mirrored
L=[(50,11),(40,9),(28,6),(16,3),(7,1),(0,1.5),(8,6),(0,8.5),(9,11),(2,15.5),(11,15),(15,17.5),(25,22),(36,26),(44,29),(50,33)]
YS=1.5
LEFT=[('M',[(50,4)]),('C',[(47.6,4),(46.2,6),(46.4,8.6)]),('C',[(40,8),(30,5.5),(15,2.5)]),('L',[(4,0.5)]),('L',[(11.5,6)]),('L',[(2.5,6.8)]),('L',[(11.5,10.2)]),('L',[(5,13.5)]),('L',[(14.5,13.8)]),('C',[(26,18),(38,23),(46,26)]),('L',[(50,31)])]
def condor(ox,oy,s,rot=0):
    import math
    c=math.cos(math.radians(rot)); sn=math.sin(math.radians(rot))
    def T(p):
        x,y=p; x-=50; y=(y-16)*YS
        return f"{ox+s*(x*c-y*sn):.1f} {oy+s*(x*sn+y*c):.1f}"
    d=''
    for cmd,pts in LEFT: d+=cmd+' '.join(T(p) for p in pts)+' '
    # right half: walk the left half backwards, mirrored
    segs=[]
    prev=(50,4)
    flat=[]
    for cmd,pts in LEFT:
        flat.append((cmd,prev,pts)); prev=pts[-1]
    for cmd,start,pts in reversed(flat[1:]):
        m=lambda p:(100-p[0],p[1])
        if cmd=='C': d+='C'+' '.join(T(m(p)) for p in [pts[1],pts[0],start])+' '
        else: d+='L'+T(m(start))+' '
    d+='Z'
    hx,hy=[float(v) for v in T((50,5.5)).split()]
    return d,(hx,hy,4.8*s)
x=0; base=asc; parts=[]; ox=None
for ch in 'Condor':
    d,adv=glyph(ch,x,1,base)
    if ch=='o' and ox is None: ox=(x,adv)
    parts.append(d); x+=adv
W=x
# accent above first o
cx=ox[0]+203+28; cy=base-516-175
S=float(sys.argv[1]) if len(sys.argv)>1 else 3.4
cd,(hx,hy,hr)=condor(cx,cy,S,float(sys.argv[2]) if len(sys.argv)>2 else -10)
H=base+f['hhea'].descent*-1
minY=min(cy-16*S*YS-(S*50*0.16)-20, base-740-20)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {minY:.0f} {W+10:.0f} {base+25-minY:.0f}"><path fill="#1d1d1f" d="{' '.join(parts)}"/><path fill="#c21f26" d="{cd}"/></svg>'''
open('wordmark.svg','w').write(svg); print(W, minY)

# --- final assets: letters in currentColor, condor in the brand red, coordinates rounded, origin at 0,0
import re
def shift(d,dx,dy):
    nums=iter(re.findall(r'-?\d+(?:\.\d+)?',d))
    out=[];
    toks=re.findall(r'[A-Za-z]|-?\d+(?:\.\d+)?',d); i=0; xy=0
    cmd=''
    for t in toks:
        if t.isalpha(): out.append(t); xy=0; cmd=t
        elif cmd in 'Vv':  # one y
            out.append(f'{float(t)+dy:.0f}')
        elif cmd in 'Hh':  # one x
            out.append(f'{float(t)+dx:.0f}')
        else:
            v=float(t)+(dx if xy==0 else dy); xy^=1; out.append(f'{v:.0f}')
    return re.sub(r' ?([A-Za-z]) ?',r'\1',' '.join(out))
top=minY; h=base+25-top
letters=shift(' '.join(parts),0,-top); bird=shift(cd,0,-top)
open('final-wordmark.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W+10:.0f} {h:.0f}"><path d="{letters}"/><path fill="#c21f26" d="{bird}"/></svg>')
# the mark: the ó alone, square
od,oadv=glyph('o',0,1,base)
ox0=ox[0]
mx=-(ox0)+ (oadv*0)  # put the o at x 0
size=max(oadv,h)+80
dx=(size-oadv)/2-ox0; dy=-top+(size-h)/2
o_only=shift(glyph('o',ox0,1,base)[0],dx,dy); bird2=shift(cd,dx,dy)
open('final-mark.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size:.0f} {size:.0f}"><path d="{o_only}"/><path fill="#c21f26" d="{bird2}"/></svg>')
print('W',W+10,'h',h,'size',size)
