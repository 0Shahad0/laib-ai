import {createContext,useContext,useState,useEffect,useCallback} from 'react'
const Context=createContext(null)
export function newSession(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
export function RewardsProvider({children}){const [ledger,setLedger]=useState(()=>{try{const v=JSON.parse(localStorage.getItem('laib-points-v2')||'{}');return Object.fromEntries(Object.entries(v).filter(([k,n])=>typeof n==='number'&&Number.isFinite(n)&&n>0))}catch{return {}}});useEffect(()=>{try{localStorage.setItem('laib-points-v2',JSON.stringify(ledger))}catch{}},[ledger]);const earn=useCallback((key,n)=>{if(!Number.isFinite(n)||n<=0)return;setLedger(old=>Object.hasOwn(old,key)?old:{...old,[key]:Math.floor(n)})},[]);return <Context.Provider value={{points:Object.values(ledger).reduce((a,b)=>a+b,0),earn}}>{children}</Context.Provider>}
export function useRewards(){return useContext(Context)}
