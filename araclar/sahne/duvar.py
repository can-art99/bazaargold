import sys;from ortak import *;from carsi import *
# 200 birim = 1 m, TZ=358 -> z=1.02 ; goruntu x -110..1390, y 60..358
W0=int(sys.argv[1]);H0=round(W0*298/1500);sifirla();kur(W0,H0,int(sys.argv[2]),maruz=.5);dunya((1,.80,.58),.13)
X=lambda u:(u-640)/200;Z=lambda v:1.02+(358-v)/200
S=siva();kc=ceviz();kd=cevizD();x0,x1=X(278),X(862)
kut(X(-130),x0,0,.18,.6,3.2,S,0);kut(x1,X(1410),0,.18,.6,3.2,S,0);kut(x0,x1,0,.18,Z(84),3.2,S,0)
# kapi: sade ceviz sove
for a,b in((x0-.09,x0+.03),(x1-.03,x1+.09)):kut(a,b,-.05,.22,.6,Z(66),kd,.012)
kut(x0-.12,x1+.12,-.06,.22,Z(88),Z(66),kc,.012)
# sol duvar: alt lambri ve rayi
kut(X(-130),x0-.09,-.03,0,.6,Z(330),mal('lam','#143229','#1d463a',rough=.5,olc=3,bump=.1,coat=.15),0);kut(X(-130),x0-.09,-.05,0,Z(332),Z(325),kc,.006)
# carsi
CX=X(590);zemin(CX-2.2,CX+2.6,.2,40);koridor(CX+.25,4.0,1.1,38.4,2.30,[],ph=2)
# sag dolap: ici kumas kapli iki raf
a0,a1=X(876),X(1272);zt,za=Z(78),Z(356);ic=mal('dolapIc','#3b2219','#4d2e22',rough=.95,olc=40,sheen=.7,bump=.1)
for q in[(a0,a1,Z(92),zt),(a0,a1,za,Z(346)),(a0,X(888),za,zt),(X(1260),a1,za,zt)]:kut(q[0],q[1],-.10,.02,q[2],q[3],kc if q[1]-q[0]>.5 else kd,.012)
kut(X(884),X(1264),-.012,-.002,Z(350),Z(90),ic,0)
for yy in(215,335):kut(X(888),X(1260),-.09,-.01,Z(yy+7),Z(yy),kc,.004)
for yy in(94,223):
    alan((X(1074),-.085,Z(yy)),(X(1074),-.02,Z(yy+95)),1.8,.03,5.2,(1,.82,.56))
    for i in range(4):
        c=torna([(0,-.004),(.018,-.004),(.02,.008)],mal('spot','#ffe6bc',emis=12),14);c.location=(X(942.25+88.5*i),-.07,Z(yy)+.0)
        kx=X(942.25+88.5*i);kut(kx-.17,kx+.17,-.085,-.012,Z(yy+121),Z(yy+93),mal('stand','#cbb692','#ddcba9',rough=.9,olc=25,sheen=.3),.02)
alan((-3.6,-3.2,3.4),(-1.6,0,1.7),1.4,.9,42,(1,.86,.66));alan((2.6,-3.4,3.3),(1.6,0,1.6),1.2,.8,20,(1,.84,.62));alan((CX,-.6,2.9),(CX,1.4,1.4),1.6,.4,10)
D=8.;cx=(-110+1390)/2;kz=1.76;mid=Z((60+358)/2);w=7.5
kamera((CX,-D,kz),(CX,0,kz),36*D/w,(X(cx)-CX)/w,(mid-kz)/w,dof=D,f=1.5);yaz(sys.argv[3])
