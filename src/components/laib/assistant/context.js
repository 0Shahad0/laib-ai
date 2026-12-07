import {useLayoutEffect,useRef} from 'react'
import {useLocation} from 'react-router-dom'
const entries=new Map()
export function useAssistantContext(slot,data){
 const {pathname}=useLocation();const id=useRef(Symbol(slot));const serialized=JSON.stringify(data)
 useLayoutEffect(()=>{const key=id.current;entries.set(key,{route:pathname,slot,data:JSON.parse(serialized)});return()=>{entries.delete(key)}},[pathname,slot,serialized])
}
export function getAssistantContext(route){return Object.fromEntries([...entries.values()].filter(e=>e.route===route).map(e=>[e.slot,e.data]))}
