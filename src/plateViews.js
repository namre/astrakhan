// Axis u points towards the fortress. v increases to the south-west.
// Lens shift keeps the verticals parallel. Intrinsics and observations refer
// to the frame inside the print, never the outer margins of the book.
const axis=-.631, c=Math.cos(axis),s=Math.sin(axis)
export const plates=[
 {key:'1896-street',pic:'sh102',title:'От кремля к Волге',credit:'А. Н. Штылько · 1896, с. 54',detail:'Слева тумба с ромбами. Правее над толпой видна маленькая двускатная крыша, а у края снимка раскрыты зонты.',
  crop:[864,1100,203,431,471,321],lens:[221,1.6,6.41,1.557,383,222,153,56],
  checks:[[161.8,9,0,173,191],[161.8,9,11.8,173,112],[166,-10,0,290,199],[166,-10,8.5,290,144],[165,-25,0,405,201],[204.6,5.8,0,118,303]]},
 {key:'1912-street',pic:'71e2653094',title:'У Эспланадной',credit:'Л. Шарбер · начало XX века',detail:'Найдите срезанный угол торгового дома. Над окнами второго этажа вывеска переходит с одной улицы на другую.',
  crop:[920,590,0,0,920,439],lens:[215,8.53,2.04,.9633,874.65,818.2,318.6,53],
  checks:[[161.8,9,0,180,350],[161.8,9,11.8,180,141],[138.5,-7.1,8.5,441,235],[164.45,11.7,0,141,353],[163,-7.6,0,560,352],[166,-10,0,580,353],[165,-25,8.5,803,220]]},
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
