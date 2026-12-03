'use strict';

function playHomeSmoke(onEnd) {
  const duration=1850;
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('2d');
  if(!context)return;

  const width=180;
  const height=Math.min(240,Math.max(90,Math.round(width*window.innerHeight/Math.max(1,window.innerWidth))));
  canvas.width=width;
  canvas.height=height;
  canvas.className='home-intro';
  canvas.setAttribute('aria-hidden','true');

  const smoothstep=(min,max,value)=>{
    const position=Math.min(1,Math.max(0,(value-min)/(max-min)));
    return position*position*(3-2*position);
  };
  const interpolate=(a,b,fraction)=>a+(b-a)*fraction;
  const random=(x,y)=>{
    let hash=Math.imul(x,374761393)+Math.imul(y,668265263);
    hash=Math.imul(hash^(hash>>>13),1274126177);
    return ((hash^(hash>>>16))>>>0)/4294967295;
  };
  const noise=(x,y)=>{
    const column=Math.floor(x),row=Math.floor(y);
    const dx=smoothstep(0,1,x-column),dy=smoothstep(0,1,y-row);
    return interpolate(
      interpolate(random(column,row),random(column+1,row),dx),
      interpolate(random(column,row+1),random(column+1,row+1),dx),
      dy
    );
  };
  const textureWidth=width*2;
  const texture=new Float32Array(textureWidth*height);
  for(let y=0;y<height;y++){
    for(let x=0;x<textureWidth;x++){
      const u=x/width,v=y/height;
      const curl=noise(u*5+14,v*6+8);
      texture[y*textureWidth+x]=
        .58*noise(u*7+curl*2.5,v*8+curl*2)+
        .28*noise(u*15+curl*4,v*18+20)+
        .14*noise(u*35,v*39+10);
    }
  }

  const pixels=context.createImageData(width,height);
  const color=pixels.data;
  for(let i=0;i<color.length;i+=4){
    color[i]=9;
    color[i+1]=9;
    color[i+2]=9;
  }

  let frame,start;
  function stop(){
    cancelAnimationFrame(frame);
    canvas.remove();
    onEnd();
  }
  function draw(timestamp){
    start??=timestamp;
    const progress=(timestamp-start)/duration;
    if(progress>=1){stop();return;}

    // The leading edge rolls in while the trailing edge exposes the page.
    const leading=-.34+progress*3.2;
    const trailing=leading-1.64;
    const drift=Math.floor((1-progress)*width);
    for(let y=0;y<height;y++){
      const row=y/height;
      const leadingWave=.12*Math.sin(row*17-progress*8)+.06*Math.sin(row*34+progress*10);
      const trailingWave=.1*Math.sin(row*15+progress*7)+.05*Math.cos(row*39-progress*10);
      const textureRow=y*textureWidth+drift;
      const pixelRow=y*width;
      for(let x=0;x<width;x++){
        const u=x/(width-1);
        const cloud=texture[textureRow+x]-.5;
        const front=leading+leadingWave-u+cloud*.48;
        const back=u-trailing-trailingWave+cloud*.59;
        const opacity=smoothstep(-.065,.24,front)*smoothstep(-.085,.2,back);
        color[(pixelRow+x)*4+3]=Math.round(opacity*255);
      }
    }
    context.putImageData(pixels,0,0);
    frame=requestAnimationFrame(draw);
  }

  document.body.append(canvas);
  frame=requestAnimationFrame(draw);
  return stop;
}
