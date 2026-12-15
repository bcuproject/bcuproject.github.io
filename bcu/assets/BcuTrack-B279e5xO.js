const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-BKn7xvaq.js","assets/index-Bm-gwVMi.css"])))=>i.map(i=>d[i]);
import{a as $e,r as a,j as r,_ as Re}from"./index-BKn7xvaq.js";import{m as Ee,M as Me,a as Ae}from"./mqtt-config-CXliFcWN.js";import{u as Pe}from"./use-livekit-radio-CkN-zviY.js";import"./radio-audio-BwU0NqbH.js";const ze=Me,De="https://router.project-osrm.org/route/v1/driving";function Fe(l,p,c,h){const T=(c-l)*Math.PI/180,B=(h-p)*Math.PI/180,Y=Math.sin(T/2)**2+Math.cos(l*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(B/2)**2;return 6371e3*2*Math.atan2(Math.sqrt(Y),Math.sqrt(1-Y))}function j(l,p=!0){if(!("speechSynthesis"in window))return;const c=new SpeechSynthesisUtterance(l);c.lang="en-GB",c.rate=1,c.volume=1;const h=speechSynthesis.getVoices(),v=h.find(T=>T.name.toLowerCase().includes("google uk"))||h.find(T=>T.lang==="en-GB")||h[0];v&&(c.voice=v),p&&speechSynthesis.cancel(),speechSynthesis.speak(c)}function F(l,p,c){return[l,p,c].map(h=>h.trim()).filter(Boolean).join(" • ")}const fe=["https://placehold.co/728x90/1a1a2e/fbbf24?text=Welcome+to+Black+Cab+Unite+%E2%80%A2+Coventry%27s+Black+Cab+Service&font=roboto","https://placehold.co/728x90/0f3460/fbbf24?text=Support+your+local+licensed+black+cabs&font=roboto","https://placehold.co/728x90/533483/fbbf24?text=Track+your+ride+live+%E2%80%A2+BCU+Coventry&font=roboto","https://placehold.co/728x90/16213e/fbbf24?text=BCU+%E2%80%A2+Book+on+WhatsApp+%E2%80%A2+Fixed+Fares&font=roboto"];function Ue(){const[l]=$e(),p=l.get("driver")||"unknown",c=l.get("job")||"",h=parseFloat(l.get("plat")||"51.5074"),v=parseFloat(l.get("plon")||"-0.1278"),T=parseFloat(l.get("dlat")||`${h+.008}`),B=parseFloat(l.get("dlon")||`${v+.005}`),Y=l.get("paddr")||"Pickup location",w=l.get("dname")||l.get("driverName")||l.get("name")||(p!=="unknown"?`Driver ${p}`:"Your driver"),L=l.get("car")||l.get("vehicle")||l.get("make")||"",y=l.get("preg")||l.get("reg")||l.get("vehicleReg")||"",M=parseFloat(l.get("destlat")||"0"),A=parseFloat(l.get("destlon")||"0"),C=l.get("destaddr")||"Destination",S=M!==0&&A!==0,Z=a.useRef(null),k=a.useRef(null),Q=a.useRef(null),O=a.useRef(null),X=a.useRef(null),q=a.useRef(null),P=a.useRef(null),he=a.useRef(0),[me,ge]=a.useState(0),[be,xe]=a.useState("--"),[re,ve]=a.useState("--"),[N,_]=a.useState(!1),[s,$]=a.useState("approaching"),[ke,U]=a.useState(F(w,L,y)),[I,ae]=a.useState(null),[ne,ye]=a.useState(!1),[we]=a.useState(()=>!!navigator.share||!!navigator.clipboard),[R,J]=a.useState(!1),E=a.useRef(`passenger_${c||Math.random().toString(36).slice(2,8)}`).current,z=a.useCallback((e,t)=>{var u;if(!((u=P.current)!=null&&u.connected))return;const n=e.startsWith("radio/webrtc/")?1:0;P.current.publish(e,JSON.stringify(t),{qos:n})},[]),b=Pe({peerId:E,peerName:"Passenger",role:"passenger",allowedSubscriberIds:[p],allowedSpeakerIds:[p],publish:z,mqttConnected:R}),[je,oe]=a.useState(!1),[ie,se]=a.useState(!1);a.useEffect(()=>{const e=()=>ye(!!document.fullscreenElement);document.addEventListener("fullscreenchange",e);const t=()=>{var n,u;document.fullscreenElement||(u=(n=document.documentElement).requestFullscreen)==null||u.call(n).catch(()=>{}),document.removeEventListener("click",t),document.removeEventListener("touchstart",t)};return document.addEventListener("click",t,{once:!0}),document.addEventListener("touchstart",t,{once:!0}),()=>{document.removeEventListener("fullscreenchange",e),document.removeEventListener("click",t),document.removeEventListener("touchstart",t)}},[]);const Te=()=>{var e,t,n;document.fullscreenElement?(n=document.exitFullscreen)==null||n.call(document).catch(()=>{}):(t=(e=document.documentElement).requestFullscreen)==null||t.call(e).catch(()=>{})},g=a.useRef({twoMin:!1,nearby:!1,outside:!1,onboard:!1,nearDest:!1,timer:null}),f=a.useCallback((e,t=!1)=>{ae({msg:e,error:t}),setTimeout(()=>ae(null),3e3)},[]),V=a.useCallback(()=>{const e=window.location.href,t=s==="onboard"?`🚕 I'm in a Black Cab Unite taxi heading to ${C}. Track my journey live:`:"🚕 My Black Cab Unite taxi is on the way! Track it live:";return{url:e,text:t,title:"Track my BCU taxi"}},[s,C]),Se=a.useCallback(async()=>{const{url:e,text:t,title:n}=V();if(navigator.share)try{await navigator.share({title:n,text:t,url:e}),f("Link shared!")}catch{}else navigator.clipboard&&(await navigator.clipboard.writeText(`${t}
${e}`),f("Link copied to clipboard!"))},[V,f]),Ce=a.useCallback(()=>{const{url:e,text:t}=V(),n=encodeURIComponent(`${t}
${e}`);window.open(`https://wa.me/?text=${n}`,"_blank","noopener,noreferrer"),f("Opening WhatsApp…")},[V,f]);a.useEffect(()=>{const e=document.title;return document.title="BCU Live Tracking · Black Cab Unite Coventry",()=>{document.title=e}},[]);const H=s==="onboard"&&S?M:h,K=s==="onboard"&&S?A:v,ce=a.useCallback(e=>{const t=w||"your driver",n=[L,y].filter(Boolean).join(" ")||"your taxi";s==="approaching"?(!g.current.twoMin&&e<=600&&e>250&&(g.current.twoMin=!0,j(`Your driver, ${t}, in vehicle ${n}, is approximately two minutes away.`)),!g.current.nearby&&e<=250&&e>60&&(g.current.nearby=!0,j(`Your driver in vehicle ${n} is arriving soon.`),g.current.timer||(g.current.timer=setInterval(()=>{j(`Your driver in vehicle ${n} is arriving shortly.`,!1)},3e4))),!g.current.outside&&e<=60&&(g.current.outside=!0,g.current.timer&&(clearInterval(g.current.timer),g.current.timer=null),j(`Your ride is here. Your driver in vehicle ${n} has arrived. Please enjoy your journey.`))):s==="onboard"&&!g.current.nearDest&&e<=200&&e>30&&(g.current.nearDest=!0,j("You're nearly at your destination."))},[w,L,y,s]),le=a.useCallback(async e=>{var u;if(!k.current)return;const t=window.L,n=`${De}/${e[1]},${e[0]};${K},${H}?overview=full&geometries=geojson`;try{const D=await(await fetch(n)).json();if(!((u=D.routes)!=null&&u.length))return;const o=D.routes[0],i=o.geometry.coordinates.map(([ue,te])=>[te,ue]),x=o.distance,d=o.duration;q.current?(q.current.setLatLngs(i),q.current.setStyle({color:s==="onboard"?"#10b981":"#3b82f6"})):q.current=t.polyline(i,{color:s==="onboard"?"#10b981":"#3b82f6",weight:4,opacity:.8}).addTo(k.current),xe(x<1e3?`${x.toFixed(0)} m`:`${(x/1e3).toFixed(2)} km`);const pe=Math.round(d/60);ve(pe<=1?"Arriving!":`${pe} min`);const _e=t.latLngBounds([e,[H,K]]);if(k.current.fitBounds(_e,{padding:[50,50]}),ce(x),s==="approaching"&&S&&Fe(e[0],e[1],h,v)<50){if($("onboard"),_(!1),g.current={twoMin:!1,nearby:!1,outside:!1,onboard:!0,nearDest:!1,timer:null},j("You've been picked up! Tracking your journey to your destination."),f("🚕 Ride started — tracking to destination"),!X.current&&S){const te=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/684/684908.png",iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-30]});X.current=t.marker([M,A],{icon:te}).addTo(k.current).bindPopup(`🏁 ${C}`)}O.current&&(O.current.remove(),O.current=null)}s==="onboard"&&x<50&&($("completed"),_(!0),j("You've arrived at your destination. Thank you for travelling with us!"))}catch(m){console.error("Routing error:",m)}},[H,K,ce,s,S,h,v,M,A,C,f]),W=a.useCallback(e=>{const t=window.L;if(!k.current||!t)return;const n=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/3097/3097180.png",iconSize:[48,48],iconAnchor:[24,24],popupAnchor:[0,-24]});Q.current?Q.current.setLatLng(e):Q.current=t.marker(e,{icon:n,zIndexOffset:1e3}).addTo(k.current).bindPopup("🚕 Your Driver"),le(e)},[le]);a.useEffect(()=>{if(!document.getElementById("leaflet-css")){const t=document.createElement("link");t.id="leaflet-css",t.rel="stylesheet",t.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",document.head.appendChild(t)}return(window.L?Promise.resolve():new Promise(t=>{if(document.getElementById("leaflet-js")){const u=setInterval(()=>{window.L&&(clearInterval(u),t())},50);return}const n=document.createElement("script");n.id="leaflet-js",n.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",n.onload=()=>t(),document.body.appendChild(n)})).then(()=>{const t=window.L;if(!Z.current||k.current)return;const n=t.map(Z.current,{zoomControl:!0,attributionControl:!0}).setView([h,v],14);t.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:20,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'}).addTo(n);const u=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/1077/1077012.png",iconSize:[40,40],iconAnchor:[20,40],popupAnchor:[0,-35]});if(O.current=t.marker([h,v],{icon:u}).addTo(n).bindPopup(`📍 Pickup: ${Y}`).openPopup(),S){const m=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/684/684908.png",iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-30]});X.current=t.marker([M,A],{icon:m}).addTo(n).bindPopup(`🏁 ${C}`)}k.current=n,setTimeout(()=>n.invalidateSize(),150),isFinite(T)&&isFinite(B)&&W([T,B])}),()=>{k.current&&(k.current.remove(),k.current=null)}},[]),a.useEffect(()=>{const e=Ee.connect(ze,{...Ae(),clientId:`tracker_${Math.random().toString(16).substr(2,8)}`,clean:!0});P.current=e;const t=`drivers/${p}/location`,n=`passengers/${c}/replies`,u=`bookings/${c}/status`;return e.on("connect",()=>{J(!0),e.subscribe(t),c&&(e.subscribe(n),e.subscribe(u)),e.subscribe(`radio/webrtc/signal/${E}`,{qos:1}),e.subscribe("radio/webrtc/presence",{qos:1}),e.subscribe("radio/ptt-state")}),e.on("close",()=>J(!1)),e.on("offline",()=>J(!1)),e.on("reconnect",()=>J(!1)),e.on("message",(m,D)=>{try{const o=JSON.parse(D.toString());if(m.startsWith("radio/webrtc/")){b.handleMqttMessage(m,o);return}if(m==="radio/ptt-state"){o.from===p&&(se(!!o.active),o.active||setTimeout(()=>se(!1),400));return}if(m===t){const i=parseFloat(o.lat??o.latitude),x=parseFloat(o.lng??o.longitude);if(!isFinite(i)||!isFinite(x))return;if(typeof o.status=="string"){const d=o.status.split(",");d.length>=2&&U(F(d[0],"",d[1]))}(o.driverName||o.name||o.vehicle||o.vehicleReg||o.registration)&&U(F(String(o.driverName||o.name||w),String(o.vehicle||L||""),String(o.vehicleReg||o.registration||y||""))),he.current=Date.now(),W([i,x])}if(m===u){const i=(o.status||"").toLowerCase();i==="onboard"||i==="picked_up"||i==="in_progress"?($("onboard"),_(!1),f("🚕 Passenger picked up — tracking to destination"),j("You've been picked up! Tracking your ride.")):(i==="completed"||i==="dropped_off")&&($("completed"),_(!0),j("You've arrived! Thank you for travelling with us."))}if(m===n){const i=o.replyType||"";i==="on_my_way"?f("🚕 Driver: On the way!"):i==="arrived"?f("✅ Driver: Arrived at pickup!"):i==="picked_up"?(f("🚕 Passenger picked up!"),$("onboard"),_(!1)):i==="dropped_off"?(f("🏁 Journey complete!"),$("completed"),_(!0)):i==="custom"&&o.text?f(`💬 Driver: ${o.text}`):f("Driver sent a message.")}}catch(o){console.error("MQTT parse error:",o)}}),()=>{e.end(!0)}},[p,c]),a.useEffect(()=>{const e=setInterval(()=>{ge(t=>(t+1)%fe.length)},4e3);return()=>clearInterval(e)},[]),a.useEffect(()=>{if(s==="completed"||!c)return;const e="https://oyzvwfsuprdpljktsrqf.supabase.co",t="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95enZ3ZnN1cHJkcGxqa3RzcnFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2OTQ2MTYsImV4cCI6MjExMjI3MDYxNn0.h6WnVN15OAdijen90TGrVeRKp_-pa-EYLJlpVYoXYMU",{createClient:n}=window.__supabase||{};let u=null,m=null;return(async()=>{u=(await Re(()=>import("./index-BKn7xvaq.js").then(x=>x.ae),__vite__mapDeps([0,1]))).createClient(e,t);const{data:i}=await u.from("driver_positions").select("lat, lng, driver_id, updated_at").eq("job_id",c).maybeSingle();i!=null&&i.lat&&(i!=null&&i.lng)&&(console.log("📍 Initial driver position from DB:",i.lat,i.lng),W([i.lat,i.lng]),i.driver_id&&U(F(w||i.driver_id,L,y))),m=u.channel(`driver_track_${c}`).on("postgres_changes",{event:"*",schema:"public",table:"driver_positions",filter:`job_id=eq.${c}`},x=>{const d=x.new;d!=null&&d.lat&&(d!=null&&d.lng)&&isFinite(d.lat)&&isFinite(d.lng)&&(console.log("📍 Realtime driver position:",d.lat,d.lng),W([d.lat,d.lng]),d.driver_id&&U(F(w||d.driver_id,L,y)))}).subscribe(),console.log(`🔗 Subscribed to realtime driver_positions for job ${c}`)})().catch(o=>console.error("Realtime setup error:",o)),()=>{m&&m.unsubscribe()}},[s,c]),a.useEffect(()=>{if(!navigator.geolocation)return;const e=navigator.geolocation.watchPosition(t=>{console.log("📍 Passenger GPS:",t.coords.latitude,t.coords.longitude)},()=>{},{enableHighAccuracy:!0,maximumAge:2e3,timeout:5e3});return()=>navigator.geolocation.clearWatch(e)},[]);const ee=e=>{if(!P.current)return;const t={type:"passenger_preset",presetType:e,driverId:p,jobId:c,timestamp:new Date().toISOString(),passengerLocation:[h,v]};P.current.publish(`drivers/${p}/presets`,JSON.stringify(t)),f({where_are_you:"Asked driver for location update",cancel_ride:"Ride cancellation sent",call_driver:"Call request sent to driver"}[e]||"Request sent")},Ie=a.useCallback(async()=>{if(oe(!0),R)try{await b.joinChannel(),f("🎙️ Voice channel ready — hold to talk")}catch(e){console.error("[Track] joinChannel failed:",e),f("Microphone access denied",!0)}},[R,b,f]),de=a.useCallback(()=>{R&&(b.startTransmitting(),z("radio/ptt-state",{from:E,name:"Passenger",to:p,jobId:c,active:!0,ts:Date.now()}))},[R,b,z,E,p,c]),G=a.useCallback(()=>{b.stopTransmitting(),z("radio/ptt-state",{from:E,name:"Passenger",to:p,jobId:c,active:!1,ts:Date.now()})},[b,z,E,p,c]),Le=s==="approaching"?"Driver approaching":s==="onboard"?"In transit":"Journey complete",Ne=s==="approaching"?"🚕":s==="onboard"?"🛣️":"🏁";return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --safe-area-inset-top: env(safe-area-inset-top, 0px);
          --safe-area-inset-bottom: env(safe-area-inset-bottom, 0px);
          --safe-area-inset-left: env(safe-area-inset-left, 0px);
          --safe-area-inset-right: env(safe-area-inset-right, 0px);
        }
        .track-app {
          display: flex; flex-direction: column;
          height: 100vh; height: calc(100vh + var(--safe-area-inset-top));
          width: 100vw; position: fixed; top:0; left:0; right:0; bottom:0;
          overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
        }
        .track-ad-banner {
          position: relative;
          height: calc(70px + var(--safe-area-inset-top));
          padding-top: var(--safe-area-inset-top);
          overflow: hidden;
          background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
          flex-shrink: 0;
        }
        .track-ad-slide {
          position: absolute; top: var(--safe-area-inset-top);
          left: var(--safe-area-inset-left); right: var(--safe-area-inset-right); bottom: 0;
          display: flex; justify-content: center; align-items: center;
          opacity: 0; transition: opacity 1s ease-in-out;
        }
        .track-ad-slide.active { opacity: 1; }
        .track-ad-slide img { width: 100%; height: 100%; object-fit: cover; }
        .track-phase-bar {
          background: ${s==="onboard"?"linear-gradient(135deg, #065f46 0%, #047857 100%)":s==="completed"?"linear-gradient(135deg, #1e40af 0%, #1d4ed8 100%)":"linear-gradient(135deg, #78350f 0%, #92400e 100%)"};
          color: #fff; padding: 8px 16px; text-align: center; flex-shrink: 0;
          font-size: 13px; font-weight: 600; letter-spacing: 0.5px;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .track-info-bar {
          background: linear-gradient(180deg, #2d3748 0%, #1a202c 100%);
          color: #fff; padding: 16px; flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }
        .track-info-container {
          display: flex; justify-content: space-around; align-items: center; gap: 16px;
          max-width: 1200px; margin: 0 auto;
        }
        .track-info-item { display: flex; flex-direction: column; align-items: center; flex: 1; min-width: 0; }
        .track-info-label {
          font-size: 12px; font-weight: 600; color: #fbbf24;
          margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;
        }
        .track-info-value {
          font-size: 16px; font-weight: 600; color: #fff;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%;
        }
        .track-info-divider { width: 1px; height: 32px; background: rgba(255,255,255,0.2); }
        .track-map { flex: 1; width: 100%; position: relative; min-height: 0; overflow: hidden; }
        .track-map .leaflet-container { height: 100%; width: 100%; }
        .track-controls {
          background: #1a202c; padding: 12px 16px;
          padding-bottom: calc(80px + var(--safe-area-inset-bottom));
          box-shadow: 0 -4px 16px rgba(0,0,0,0.12);
          border-top: 1px solid #fbbf24; flex-shrink: 0;
        }
        .track-btn-container {
          display: flex; gap: 8px; justify-content: center; max-width: 1200px; margin: 0 auto;
        }
        .track-btn {
          flex: 1 1 0; min-width: 0; padding: 12px 8px; border-radius: 12px;
          font-size: 14px; font-weight: 600; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1); white-space: nowrap;
        }
        .track-btn:active { transform: scale(0.95); }
        .track-btn-primary { background: #fbbf24; color: #1a202c; }
        .track-btn-danger { background: #ef4444; color: #fff; }
        .track-btn-secondary { background: #3b82f6; color: #fff; }
        .track-btn-share { background: #10b981; color: #fff; }
        .track-btn-whatsapp { background: #25D366; color: #fff; }
        .track-toast {
          position: fixed; bottom: calc(140px + var(--safe-area-inset-bottom));
          left: 50%; transform: translateX(-50%);
          background: #1a202c; color: #fff; padding: 12px 24px;
          border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.2);
          z-index: 1000; opacity: 0; transition: opacity 0.3s ease; pointer-events: none;
        }
        .track-toast.show { opacity: 1; }
        .track-toast.error { background: #ef4444; }
        .track-arrived-overlay {
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.6); display: flex; flex-direction: column;
          align-items: center; justify-content: center; z-index: 999;
          animation: fadeInOverlay 0.5s ease-out;
        }
        @keyframes fadeInOverlay { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.95); }
          100% { transform: scale(1); opacity: 1; }
        }
        .track-arrived-card {
          background: ${s==="completed"?"linear-gradient(135deg, #1e40af 0%, #1d4ed8 100%)":"linear-gradient(135deg, #16a34a 0%, #15803d 100%)"};
          color: white; border-radius: 20px; padding: 32px 40px;
          text-align: center; box-shadow: 0 8px 32px rgba(0,0,0,0.3);
          animation: bounceIn 0.6s ease-out;
        }
        .track-arrived-card .emoji { font-size: 48px; margin-bottom: 12px; }
        .track-arrived-card h2 { font-size: 24px; font-weight: 700; margin-bottom: 8px; }
        .track-arrived-card p { font-size: 16px; opacity: 0.9; }
        .track-arrived-card .reg { 
          display: inline-block; margin-top: 12px; padding: 6px 16px;
          background: rgba(255,255,255,0.2); border-radius: 8px;
          font-size: 18px; font-weight: 700; letter-spacing: 2px;
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 8px rgba(251,191,36,0.4); }
          50% { box-shadow: 0 0 20px rgba(251,191,36,0.8); }
        }
        .track-info-bar.arriving { animation: pulseGlow 1.5s ease-in-out infinite; }
        .track-fullscreen-btn {
          position: absolute; top: calc(8px + var(--safe-area-inset-top)); right: 8px;
          z-index: 1001; width: 40px; height: 40px; border-radius: 8px;
          background: rgba(26,32,44,0.8); border: 1px solid rgba(251,191,36,0.4);
          color: #fbbf24; font-size: 20px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          backdrop-filter: blur(4px); transition: all 0.2s;
        }
        .track-fullscreen-btn:active { transform: scale(0.9); }
        .track-voice-panel {
          position: fixed;
          bottom: calc(180px + var(--safe-area-inset-bottom));
          right: 12px;
          width: 240px;
          background: rgba(15, 19, 28, 0.96);
          border: 1px solid #fbbf24;
          border-radius: 16px;
          padding: 14px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5);
          z-index: 1100;
          backdrop-filter: blur(8px);
          color: #fff;
        }
        .track-voice-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 8px; gap: 8px;
        }
        .track-voice-title {
          font-size: 13px; font-weight: 700; color: #fbbf24;
          display: flex; flex-direction: column; gap: 2px;
        }
        .track-voice-status {
          font-size: 10px; font-weight: 500; letter-spacing: 0.3px;
        }
        .track-voice-status.ok { color: #10b981; }
        .track-voice-status.wait { color: #94a3b8; }
        .track-voice-close {
          background: transparent; border: none; color: #94a3b8;
          font-size: 16px; cursor: pointer; padding: 4px 8px;
        }
        .track-voice-close:hover { color: #fff; }
        .track-voice-state {
          text-align: center; font-size: 12px; font-weight: 600;
          color: #94a3b8; margin-bottom: 10px; min-height: 18px;
        }
        .track-voice-state.tx, .track-voice-state.remote { color: #ef4444; }
        .track-ptt-btn {
          margin: 0 auto; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 2px;
          width: 76px; height: 76px; border-radius: 50%;
          border: 3px solid #444;
          background: linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%);
          color: #94a3b8; font-size: 22px; cursor: pointer;
          user-select: none; touch-action: none;
          transition: all 0.15s ease;
        }
        .track-ptt-btn span { font-size: 10px; font-weight: 800; letter-spacing: 1px; }
        .track-ptt-btn:hover:not(:disabled) { border-color: #666; }
        .track-ptt-btn.active {
          border-color: #ef4444;
          background: rgba(127, 29, 29, 0.6);
          color: #ef4444;
          box-shadow: 0 0 24px rgba(239,68,68,0.5);
          transform: scale(1.05);
        }
        .track-ptt-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        @media (max-width: 768px) {
          .track-ad-banner { height: calc(60px + var(--safe-area-inset-top)); }
          .track-info-value { font-size: 14px; }
          .track-info-label { font-size: 11px; }
          .track-controls { padding-bottom: calc(70px + var(--safe-area-inset-bottom)); }
          .track-btn { padding: 10px 6px; font-size: 12px; min-height: 48px; gap: 4px; }
          .track-arrived-card { padding: 24px 28px; }
          .track-arrived-card .emoji { font-size: 40px; }
          .track-arrived-card h2 { font-size: 20px; }
        }
      `}),r.jsxs("div",{className:"track-app",children:[r.jsx("button",{className:"track-fullscreen-btn",onClick:Te,title:ne?"Exit fullscreen":"Go fullscreen",children:ne?"✕":"⛶"}),r.jsx("div",{className:"track-ad-banner",children:fe.map((e,t)=>r.jsx("div",{className:`track-ad-slide ${t===me?"active":""}`,children:r.jsx("img",{src:e,alt:`Ad ${t+1}`})},t))}),r.jsxs("div",{className:"track-phase-bar",children:[r.jsx("span",{children:Ne}),r.jsx("span",{children:Le}),s==="onboard"&&S&&r.jsxs("span",{style:{opacity:.8,fontWeight:400},children:["→ ",C]})]}),r.jsx("div",{className:`track-info-bar ${re==="Arriving!"?"arriving":""}`,children:r.jsxs("div",{className:"track-info-container",children:[r.jsxs("div",{className:"track-info-item",children:[r.jsx("span",{className:"track-info-label",children:"🚖 Driver"}),r.jsx("span",{className:"track-info-value",children:ke})]}),r.jsx("div",{className:"track-info-divider"}),r.jsxs("div",{className:"track-info-item",children:[r.jsx("span",{className:"track-info-label",children:s==="onboard"?"🏁 To Dest":"📍 Distance"}),r.jsx("span",{className:"track-info-value",children:N&&s==="completed"?"Arrived!":N?"Here!":be})]}),r.jsx("div",{className:"track-info-divider"}),r.jsxs("div",{className:"track-info-item",children:[r.jsx("span",{className:"track-info-label",children:"⏱ ETA"}),r.jsx("span",{className:"track-info-value",children:N&&s==="completed"?"Complete!":N?"Arrived!":re})]})]})}),r.jsxs("div",{className:"track-map",children:[r.jsx("div",{ref:Z,style:{height:"100%",width:"100%"}}),N&&s==="completed"&&r.jsx("div",{className:"track-arrived-overlay",children:r.jsxs("div",{className:"track-arrived-card",children:[r.jsx("div",{className:"emoji",children:"🏁"}),r.jsx("h2",{children:"Journey Complete!"}),r.jsxs("p",{children:["You've arrived at ",C]}),r.jsx("p",{style:{marginTop:8,opacity:.8},children:"Thank you for travelling with us"}),y&&r.jsx("div",{className:"reg",children:y})]})}),N&&s!=="completed"&&!S&&r.jsx("div",{className:"track-arrived-overlay",children:r.jsxs("div",{className:"track-arrived-card",children:[r.jsx("div",{className:"emoji",children:"🚕"}),r.jsx("h2",{children:"Your taxi has arrived!"}),r.jsxs("p",{children:["Look out for ",w]}),y&&r.jsx("div",{className:"reg",children:y})]})})]}),r.jsx("div",{className:"track-controls",children:r.jsxs("div",{className:"track-btn-container",children:[s!=="completed"&&r.jsxs(r.Fragment,{children:[r.jsx("button",{className:"track-btn track-btn-primary",onClick:()=>ee("where_are_you"),children:"📍 Where?"}),r.jsx("button",{className:"track-btn track-btn-danger",onClick:()=>ee("cancel_ride"),children:"❌ Cancel"}),r.jsx("button",{className:"track-btn track-btn-secondary",onClick:()=>{ee("call_driver"),Ie()},children:"📞 Call"})]}),r.jsx("button",{className:"track-btn track-btn-whatsapp",onClick:Ce,children:"💬 WhatsApp"}),we&&r.jsx("button",{className:"track-btn track-btn-share",onClick:Se,children:"📤 Share"})]})}),r.jsx("div",{className:`track-toast ${I?"show":""} ${I!=null&&I.error?"error":""}`,children:I==null?void 0:I.msg}),je&&r.jsxs("div",{className:"track-voice-panel",children:[r.jsxs("div",{className:"track-voice-header",children:[r.jsxs("span",{className:"track-voice-title",children:["🎙️ Talk to ",w,r.jsx("span",{className:`track-voice-status ${b.connectedPeers.length>0?"ok":"wait"}`,children:b.connectedPeers.length>0?"Connected":"Connecting…"})]}),r.jsx("button",{className:"track-voice-close",onClick:()=>oe(!1),"aria-label":"Close",children:"✕"})]}),r.jsx("div",{className:`track-voice-state ${ie?"remote":b.isTransmitting?"tx":""}`,children:ie?`🔴 ${w} is speaking…`:b.isTransmitting?"🔴 You are transmitting…":"Hold the button to talk"}),r.jsxs("button",{className:`track-ptt-btn ${b.isTransmitting?"active":""}`,onMouseDown:de,onMouseUp:G,onMouseLeave:G,onTouchStart:e=>{e.preventDefault(),de()},onTouchEnd:e=>{e.preventDefault(),G()},onTouchCancel:G,onContextMenu:e=>e.preventDefault(),disabled:!R,children:[b.isTransmitting?"🎙️":"🎤",r.jsx("span",{children:"PTT"})]})]})]})]})}export{Ue as default};
