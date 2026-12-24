import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {C,s} from './theme';
export function Button({label,onPress,secondary=false,disabled=false}:{label:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}){return <Pressable accessibilityRole="button" accessibilityState={{disabled}} disabled={disabled} onPress={onPress} style={({pressed})=>[s.btn,secondary&&s.secondary,(pressed||disabled)&&{opacity:0.65}]}><Text style={[s.btnText,secondary&&{color:C.deep}]}>{label}</Text></Pressable>}
export function Heading({title,desc}:{title:string;desc?:string}){return <View style={{gap:6}}><Text accessibilityRole="header" style={s.h1}>{title}</Text>{desc&&<Text style={s.body}>{desc}</Text>}</View>}
export function Card({children}:{children:React.ReactNode}){return <View style={s.card}>{children}</View>}
export function Notice({children}:{children:string}){return <Text style={s.notice}>{children}</Text>}
export function Chip({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}){return <Pressable accessibilityRole="button" accessibilityState={{selected}} onPress={onPress} style={[s.chip,selected&&{backgroundColor:C.deep,borderColor:C.deep}]}><Text style={[s.small,selected&&{color:C.white}]}>{label}</Text></Pressable>}
