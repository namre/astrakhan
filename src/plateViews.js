// Axis u points towards the fortress. v increases to the south-west.
// Lens shift keeps the verticals parallel. Intrinsics and observations refer
// to the frame inside the print, never the outer margins of the book.
const axis=-.631, c=Math.cos(axis),s=Math.sin(axis)
export const plates=[
 {key:'1896-street',pic:'sh102',title:'От кремля к Волге',credit:'А. Н. Штылько · 1896, с. 54',detail:'Слева тумба с ромбами. Правее над толпой видна маленькая двускатная крыша, а у края снимка раскрыты зонты.',
  crop:[864,1100,203,431,471,321],lens:[270.11,1.92,6.58,1.48467,464.76,257.47,151.05,75],
  checks:[[194.57,9.12,0,173,191],[194.57,9.12,11.8,173,118],[197.27,11.82,0,151,192],[166,-8,12.4,264,122],[165,-25,12.4,335,122],[204.4,-8.6,0,290,199],[205.5,-9.7,7.9,301,143],[205.5,-25.16,0,405,201],[249.54,6.21,0,118,303]]},
 {key:'1912-street',pic:'71e2653094',title:'У Эспланадной',credit:'Л. Шарбер · начало XX века',detail:'За вагоном видны семь окон дома Гурболиковых. Справа, ближе к нам, — угловая лавка с пятью окнами.',
  crop:[920,590,0,0,920,439],lens:[244.46,28.73,1.868,1.20644,966.13,165,322.83,55],
  checks:[[194.57,9.12,0,180,350],[194.57,9.12,11.8,180,141],[197.27,11.82,0,141,353],[197.27,11.82,11.8,141,133],[166,-8,12.4,230,210],[166,-8,0,230,340],[165,-25,12.4,396,219],[194,-8.6,7.9,441,235],[204.4,-8.6,0,560,352],[204.4,-8.6,7.9,560,218],[205.5,-9.7,0,580,353],[205.5,-25.16,7.9,803,220]]},
 {key:'1912-bank',pic:'8fe1b9269b',title:'Поворот на Скаржинскую',credit:'Русско-Азиатский банк · начало XX века',detail:'От угла с телеграфным столбом отсчитайте четыре верхних окна по Скаржинской. Дальше крыша понижается.',
  crop:[960,631,0,0,960,631],lens:[8.09,15.97,1.74,.2852,843.94,622.77,516.7,27],
  checks:[[-7.3,-8.3,0,382,565],[-7.3,-8.3,12.2,382,206],[-16,-8.2,12.2,152,229],[-7.8,-19.9,12.2,526,300],[-9.4,-63.7,0,692,533],[-4.65,-7,0,433,574]]}
]
export function pose(plate){
 const [u,v,h,a,,,,d]=plate.lens,yaw=a+axis
 return [-3+u*c+v*s-d*Math.sin(yaw),-324-u*s+v*c-d*Math.cos(yaw),h,yaw,0,d]
}
export function cameraFrame(plate,rect){
 const [, , , ,w,h]=plate.crop,[,,,,f,cx,cy]=plate.lens
 const scale=Math.min(rect.w/w,rect.h/h)
 const x=rect.x+(rect.w-w*scale)/2,y=rect.y+(rect.h-h*scale)/2
 // The renderer uses a 48° vertical lens and the virtual sub-frame as its
 // principal point. No stretching, mirroring or homography on the scan.
 const span=2*f*scale*Math.tan(24*Math.PI/180)
 return {x:x+cx*scale-span/2,y:y+cy*scale-span/2,w:span,h:span}
}
