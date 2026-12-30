// The street view was composed as it comes out of the kept copy of the city, see
// streets.js: the haze and the sky are blended in linear light there, and on the canvas
// after the conversion to sRGB. A frame drawn straight to the canvas has to look the same,
// or the colours would jump every time the camera stops. Views from far above always go
// to the canvas and keep the harder haze.
import {ShaderChunk} from 'three'

// Shared by the sky and the water, whose shaders know nothing of colour spaces.
export const soft={value:0}
export const softly='if(soft>0.)gl_FragColor=linearToOutputTexel(gl_FragColor);'

ShaderChunk.colorspace_fragment='vec3 unconverted=gl_FragColor.rgb;\n'+ShaderChunk.colorspace_fragment
// The density only enters squared, so its sign can carry the choice to every material.
ShaderChunk.fog_fragment=ShaderChunk.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',`
	#ifdef FOG_EXP2
	if(fogDensity<0.)gl_FragColor.rgb=linearToOutputTexel(vec4(mix(unconverted,sRGBTransferEOTF(vec4(fogColor,1.)).rgb,fogFactor),1.)).rgb;
	else
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );`)

// Draw to the canvas as if through the copy.
export function direct(rend,city,camera){
 city.fog.density*=-1;soft.value=1
 rend.render(city,camera)
 city.fog.density*=-1;soft.value=0
}
