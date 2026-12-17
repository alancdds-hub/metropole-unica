init(20261);refresh();menu();tick();requestAnimationFrame(frame);let k=0;
setInterval(()=>{k++;if(!hudHold&&speed&&k%(speed==3?1:3)==0)tick()},333);
