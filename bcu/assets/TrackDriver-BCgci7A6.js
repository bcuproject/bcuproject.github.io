const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-CuhhvTdX.js","assets/index-le-IBKn7.css"])))=>i.map(i=>d[i]);
import{a as Be,r as n,_ as Ie,j as r}from"./index-CuhhvTdX.js";import{m as Ue,M as Ge,a as Ze}from"./mqtt-config-CXliFcWN.js";import{u as We}from"./use-livekit-radio-WQiwZeVS.js";import{u as Xe}from"./use-ptt-hotkey-BDKqh-TC.js";import"./radio-audio-BwU0NqbH.js";const Ke=Ge,Qe="https://router.project-osrm.org/route/v1/driving";function He(l,f,i,x){const S=(i-l)*Math.PI/180,B=(x-f)*Math.PI/180,U=Math.sin(S/2)**2+Math.cos(l*Math.PI/180)*Math.cos(i*Math.PI/180)*Math.sin(B/2)**2;return 6371e3*2*Math.atan2(Math.sqrt(U),Math.sqrt(1-U))}function j(l,f=!0){if(!("speechSynthesis"in window))return;const i=new SpeechSynthesisUtterance(l);i.lang="en-GB",i.rate=1,i.volume=1;const x=speechSynthesis.getVoices(),y=x.find(S=>S.name.toLowerCase().includes("google uk"))||x.find(S=>S.lang==="en-GB")||x[0];y&&(i.voice=y),f&&speechSynthesis.cancel(),speechSynthesis.speak(i)}function V(l,f,i){return[l,f,i].map(x=>x.trim()).filter(Boolean).join(" • ")}const Te=["https://placehold.co/728x90/1a1a2e/fbbf24?text=Welcome+to+Black+Cab+Unite+%E2%80%A2+Coventry%27s+Black+Cab+Service&font=roboto","https://placehold.co/728x90/0f3460/fbbf24?text=Support+your+local+licensed+black+cabs&font=roboto","https://placehold.co/728x90/533483/fbbf24?text=Track+your+ride+live+%E2%80%A2+BCU+Coventry&font=roboto"],et="Welcome to B C U, our new black cab service in Coventry. We hope you have a comfortable journey. Please support your local licensed black cabs. Sit back, relax, and enjoy the ride.";function it(){var ve,ke,ye,we;const[l]=Be(),f=l.get("driver")||"unknown",i=l.get("job")||"",x=parseFloat(l.get("plat")||"51.5074"),y=parseFloat(l.get("plon")||"-0.1278"),S=l.get("dlat")?parseFloat(l.get("dlat")):NaN,B=l.get("dlon")?parseFloat(l.get("dlon")):NaN,U=l.get("paddr")||"Pickup location",I=l.get("dname")||l.get("driverName")||l.get("name")||(f!=="unknown"?`Driver ${f}`:"Your driver"),L=l.get("car")||l.get("vehicle")||l.get("make")||"",w=l.get("preg")||l.get("reg")||l.get("vehicleReg")||"",D=parseFloat(l.get("destlat")||"0"),O=parseFloat(l.get("destlon")||"0"),C=l.get("destaddr")||"Destination",N=D!==0&&O!==0,ee=n.useRef(null),k=n.useRef(null),te=n.useRef(null),R=n.useRef(null),re=n.useRef(null),G=n.useRef(null),T=n.useRef(null),ce=n.useRef(0),[Se,Ne]=n.useState(0),[Ce,_e]=n.useState("--"),[le,Le]=n.useState("--"),[E,M]=n.useState(!1),[s,$]=n.useState("approaching"),[Re,Z]=n.useState(V(I,L,w)),[_,de]=n.useState(null),[pe,Ee]=n.useState(!1),[Me]=n.useState(()=>!!navigator.share||!!navigator.clipboard),[Y,W]=n.useState(!1),[z,$e]=n.useState([]),[ze,Pe]=n.useState(!0),[X,Ae]=n.useState(0),ue=n.useRef(!1),P=n.useRef(`passenger_${i||Math.random().toString(36).slice(2,8)}`).current,F=n.useCallback((e,t)=>{var d;if(!((d=T.current)!=null&&d.connected))return;const a=e.startsWith("radio/webrtc/")?1:0;T.current.publish(e,JSON.stringify(t),{qos:a})},[]),De=`passenger-${f}`,m=We({peerId:P,peerName:"Passenger",role:"passenger",channelId:De,publish:F,mqttConnected:Y}),[fe,be]=n.useState(!1),[he,ge]=n.useState(!1);n.useEffect(()=>{const e=()=>Ee(!!document.fullscreenElement);document.addEventListener("fullscreenchange",e);const t=()=>{var a,d;document.fullscreenElement||(d=(a=document.documentElement).requestFullscreen)==null||d.call(a).catch(()=>{}),document.removeEventListener("click",t),document.removeEventListener("touchstart",t)};return document.addEventListener("click",t,{once:!0}),document.addEventListener("touchstart",t,{once:!0}),()=>{document.removeEventListener("fullscreenchange",e),document.removeEventListener("click",t),document.removeEventListener("touchstart",t)}},[]);const Oe=()=>{var e,t,a;document.fullscreenElement?(a=document.exitFullscreen)==null||a.call(document).catch(()=>{}):(t=(e=document.documentElement).requestFullscreen)==null||t.call(e).catch(()=>{})},v=n.useRef({twoMin:!1,nearby:!1,outside:!1,onboard:!1,nearDest:!1,timer:null}),h=n.useCallback((e,t=!1)=>{de({msg:e,error:t}),setTimeout(()=>de(null),3e3)},[]),K=n.useCallback(()=>{const e=window.location.href,t=s==="onboard"?`🚕 I'm in a taxi heading to ${C}. Track my journey live:`:"🚕 My taxi is on the way! Track it live:";return{url:e,text:t,title:"Track my taxi ride"}},[s,C]),Ye=n.useCallback(async()=>{const{url:e,text:t,title:a}=K();if(navigator.share)try{await navigator.share({title:a,text:t,url:e}),h("Link shared!")}catch{}else navigator.clipboard&&(await navigator.clipboard.writeText(`${t}
${e}`),h("Link copied to clipboard!"))},[K,h]),Fe=n.useCallback(()=>{const{url:e,text:t}=K(),a=encodeURIComponent(`${t}
${e}`);window.open(`https://wa.me/?text=${a}`,"_blank","noopener,noreferrer"),h("Opening WhatsApp…")},[K,h]),ae=s==="onboard"&&N?D:x,ne=s==="onboard"&&N?O:y,me=n.useCallback(e=>{const t=I||"your driver",a=[L,w].filter(Boolean).join(" ")||"your taxi";s==="approaching"?(!v.current.twoMin&&e<=600&&e>250&&(v.current.twoMin=!0,j(`Your driver, ${t}, in vehicle ${a}, is approximately two minutes away.`)),!v.current.nearby&&e<=250&&e>60&&(v.current.nearby=!0,j(`Your driver in vehicle ${a} is arriving soon.`),v.current.timer||(v.current.timer=setInterval(()=>{j(`Your driver in vehicle ${a} is arriving shortly.`,!1)},3e4))),!v.current.outside&&e<=60&&(v.current.outside=!0,v.current.timer&&(clearInterval(v.current.timer),v.current.timer=null),j(`Your ride is here. Your driver in vehicle ${a} has arrived. Please enjoy your journey.`))):s==="onboard"&&!v.current.nearDest&&e<=200&&e>30&&(v.current.nearDest=!0,j("You're nearly at your destination."))},[I,L,w,s]),xe=n.useCallback(async e=>{var d;if(!k.current)return;const t=window.L,a=`${Qe}/${e[1]},${e[0]};${ne},${ae}?overview=full&geometries=geojson`;try{const g=await(await fetch(a)).json();if(!((d=g.routes)!=null&&d.length))return;const p=g.routes[0],u=p.geometry.coordinates.map(([je,se])=>[se,je]),o=p.distance,c=p.duration;G.current?(G.current.setLatLngs(u),G.current.setStyle({color:s==="onboard"?"#10b981":"#3b82f6"})):G.current=t.polyline(u,{color:s==="onboard"?"#10b981":"#3b82f6",weight:4,opacity:.8}).addTo(k.current),_e(o<1e3?`${o.toFixed(0)} m`:`${(o/1e3).toFixed(2)} km`);const A=Math.round(c/60);Le(A<=1?"Arriving!":`${A} min`);const q=t.latLngBounds([e,[ae,ne]]);if(k.current.fitBounds(q,{padding:[50,50]}),me(o),s==="approaching"&&N&&He(e[0],e[1],x,y)<50){if($("onboard"),M(!1),v.current={twoMin:!1,nearby:!1,outside:!1,onboard:!0,nearDest:!1,timer:null},j("You've been picked up! Tracking your journey to your destination."),h("🚕 Ride started — tracking to destination"),!re.current&&N){const se=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/684/684908.png",iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-30]});re.current=t.marker([D,O],{icon:se}).addTo(k.current).bindPopup(`🏁 ${C}`)}R.current&&(R.current.remove(),R.current=null)}s==="onboard"&&o<50&&($("completed"),M(!0),j("You've arrived at your destination. Thank you for travelling with us!"))}catch(b){console.error("Routing error:",b)}},[ae,ne,me,s,N,x,y,D,O,C,h]),Q=n.useCallback(e=>{const t=window.L;if(!k.current||!t)return;const a=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/3097/3097180.png",iconSize:[48,48],iconAnchor:[24,24],popupAnchor:[0,-24]});te.current?te.current.setLatLng(e):te.current=t.marker(e,{icon:a,zIndexOffset:1e3}).addTo(k.current).bindPopup("🚕 Your Driver"),xe(e)},[xe]);n.useEffect(()=>{if(!document.getElementById("leaflet-css")){const t=document.createElement("link");t.id="leaflet-css",t.rel="stylesheet",t.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",document.head.appendChild(t)}return(window.L?Promise.resolve():new Promise(t=>{if(document.getElementById("leaflet-js")){const d=setInterval(()=>{window.L&&(clearInterval(d),t())},50);return}const a=document.createElement("script");a.id="leaflet-js",a.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",a.onload=()=>t(),document.body.appendChild(a)})).then(()=>{const t=window.L;if(!ee.current||k.current)return;const a=t.map(ee.current,{zoomControl:!0,attributionControl:!0}).setView([x,y],14);t.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:20,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'}).addTo(a);const d=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/1077/1077012.png",iconSize:[40,40],iconAnchor:[20,40],popupAnchor:[0,-35]});if(R.current=t.marker([x,y],{icon:d}).addTo(a).bindPopup(`📍 Pickup: ${U}`).openPopup(),N){const b=t.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/684/684908.png",iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-30]});re.current=t.marker([D,O],{icon:b}).addTo(a).bindPopup(`🏁 ${C}`)}k.current=a,setTimeout(()=>a.invalidateSize(),150),isFinite(S)&&isFinite(B)&&Q([S,B])}),()=>{k.current&&(k.current.remove(),k.current=null)}},[]),n.useEffect(()=>{const e=Ue.connect(Ke,{...Ze(),clientId:`tracker_${Math.random().toString(16).substr(2,8)}`,clean:!0});T.current=e;const t=`bcunite/drivers/${f}/location`,a=`bcunite/drivers/${f}/status`,d=`bcunite/passengers/${i}/replies`,b=`bcunite/bookings/${i}/status`,g=`bcunite/bookings/${i}/ads`;return e.on("connect",()=>{W(!0),e.subscribe(t),e.subscribe(a),i&&(e.subscribe(d),e.subscribe(b),e.subscribe(g)),e.subscribe(`radio/webrtc/signal/${P}`,{qos:1}),e.subscribe("radio/webrtc/presence",{qos:1}),e.subscribe("radio/ptt-state")}),e.on("close",()=>W(!1)),e.on("offline",()=>W(!1)),e.on("reconnect",()=>W(!1)),e.on("message",(p,u)=>{try{const o=JSON.parse(u.toString());if(p.startsWith("radio/webrtc/")){m.handleMqttMessage(p,o);return}if(p==="radio/ptt-state"){o.from===f&&(ge(!!o.active),o.active||setTimeout(()=>ge(!1),400));return}if(p===t||p===a){const c=parseFloat(o.lat??o.latitude),A=parseFloat(o.lng??o.longitude);if(!isFinite(c)||!isFinite(A)||c===0&&A===0||p===a&&Date.now()-ce.current<8e3)return;if(typeof o.status=="string"){const q=o.status.split(",");q.length>=2&&Z(V(q[0],"",q[1]))}(o.driverName||o.name||o.vehicle||o.vehicleReg||o.registration)&&Z(V(String(o.driverName||o.name||I),String(o.vehicle||L||""),String(o.vehicleReg||o.registration||w||""))),ce.current=Date.now(),Q([c,A])}if(p===b){const c=(o.status||"").toLowerCase();c==="onboard"||c==="picked_up"||c==="in_progress"?($("onboard"),M(!1),h("🚕 Passenger picked up — tracking to destination"),j("You've been picked up! Tracking your ride.")):(c==="completed"||c==="dropped_off")&&($("completed"),M(!0),j("You've arrived! Thank you for travelling with us."))}if(p===d){const c=o.replyType||"";c==="on_my_way"?h("🚕 Driver: On the way!"):c==="arrived"?h("✅ Driver: Arrived at pickup!"):c==="picked_up"?(h("🚕 Passenger picked up!"),$("onboard"),M(!1)):c==="dropped_off"?(h("🏁 Journey complete!"),$("completed"),M(!0)):c==="custom"&&o.text?h(`💬 Driver: ${o.text}`):h("Driver sent a message.")}p===g&&typeof o.enabled=="boolean"&&(Pe(o.enabled),h(o.enabled?"🎬 Ads on":"🔇 Ads off"))}catch(o){console.error("MQTT parse error:",o)}}),()=>{e.end(!0)}},[f,i]),n.useEffect(()=>{const e=setInterval(()=>{Ne(t=>(t+1)%Te.length)},4e3);return()=>clearInterval(e)},[]),n.useEffect(()=>{let e=!1;return(async()=>{try{const t=await Ie(()=>import("./index-CuhhvTdX.js").then(p=>p.ae),__vite__mapDeps([0,1])),a="https://oyzvwfsuprdpljktsrqf.supabase.co",d="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95enZ3ZnN1cHJkcGxqa3RzcnFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2OTQ2MTYsImV4cCI6MjExMjI3MDYxNn0.h6WnVN15OAdijen90TGrVeRKp_-pa-EYLJlpVYoXYMU",b=t.createClient(a,d),{data:g}=await b.from("track_ads").select("id,title,video_url,poster_url").eq("is_enabled",!0).order("sort_order",{ascending:!0});!e&&g&&$e(g)}catch(t){console.warn("[TrackDriver] failed to load video ads:",t)}})(),()=>{e=!0}},[]),n.useEffect(()=>{if(s!=="onboard"||ue.current)return;ue.current=!0;const e=setTimeout(()=>j(et,!0),800);return()=>clearTimeout(e)},[s]),n.useEffect(()=>{if(s==="completed"||!i)return;const e="https://oyzvwfsuprdpljktsrqf.supabase.co",t="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95enZ3ZnN1cHJkcGxqa3RzcnFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2OTQ2MTYsImV4cCI6MjExMjI3MDYxNn0.h6WnVN15OAdijen90TGrVeRKp_-pa-EYLJlpVYoXYMU",{createClient:a}=window.__supabase||{};let d=null,b=null;return(async()=>{d=(await Ie(()=>import("./index-CuhhvTdX.js").then(o=>o.ae),__vite__mapDeps([0,1]))).createClient(e,t);const{data:u}=await d.from("driver_positions").select("lat, lng, driver_id, updated_at").eq("job_id",i).maybeSingle();u!=null&&u.lat&&(u!=null&&u.lng)&&(console.log("📍 Initial driver position from DB:",u.lat,u.lng),Q([u.lat,u.lng]),u.driver_id&&Z(V(I||u.driver_id,L,w))),b=d.channel(`driver_track_${i}`).on("postgres_changes",{event:"*",schema:"public",table:"driver_positions",filter:`job_id=eq.${i}`},o=>{const c=o.new;c!=null&&c.lat&&(c!=null&&c.lng)&&isFinite(c.lat)&&isFinite(c.lng)&&(console.log("📍 Realtime driver position:",c.lat,c.lng),Q([c.lat,c.lng]),c.driver_id&&Z(V(I||c.driver_id,L,w)))}).subscribe(),console.log(`🔗 Subscribed to realtime driver_positions for job ${i}`)})().catch(p=>console.error("Realtime setup error:",p)),()=>{b&&b.unsubscribe()}},[s,i]),n.useEffect(()=>{if(!navigator.geolocation||s!=="approaching")return;let e=0;const t=navigator.geolocation.watchPosition(a=>{const d=a.coords.latitude,b=a.coords.longitude,g=a.coords.accuracy;if(!isFinite(d)||!isFinite(b))return;R.current&&k.current&&R.current.setLatLng([d,b]);const p=Date.now();if(p-e<3e3)return;e=p;const u=T.current;u!=null&&u.connected&&i&&u.publish(`bcunite/passengers/${i}/location`,JSON.stringify({lat:d,lng:b,accuracy:g,ts:p}),{qos:0,retain:!0})},a=>console.warn("Passenger GPS error:",a),{enableHighAccuracy:!0,maximumAge:2e3,timeout:1e4});return()=>navigator.geolocation.clearWatch(t)},[s,i]);const oe=async e=>{if(!T.current)return;const t=new Date().toISOString(),a={type:"passenger_preset",presetType:e,driverId:f,jobId:i,timestamp:t,passengerLocation:[x,y]};if(T.current.publish(`bcunite/drivers/${f}/presets`,JSON.stringify(a)),e==="cancel_ride"&&i){const b={jobId:i,type:"cancelled",cancelledBy:"passenger",reason:"passenger_cancel_tracking",ts:Date.now(),timestamp:t};try{T.current.publish(`bcunite/jobs/${i}/cancelled`,JSON.stringify(b),{qos:1,retain:!1}),T.current.publish(`bcunite/jobs/${i}/passenger-cancel`,JSON.stringify(b),{qos:1,retain:!1}),f&&T.current.publish(`bcunite/jobs/${i}/cancelled/${f}`,JSON.stringify(b),{qos:1,retain:!1})}catch(g){console.warn("[Track] cancel publish failed",g)}try{const g="https://oyzvwfsuprdpljktsrqf.supabase.co",p="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95enZ3ZnN1cHJkcGxqa3RzcnFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2OTQ2MTYsImV4cCI6MjExMjI3MDYxNn0.h6WnVN15OAdijen90TGrVeRKp_-pa-EYLJlpVYoXYMU";g&&p&&await fetch(`${g}/functions/v1/cancel-booking`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${p}`,apikey:p},body:JSON.stringify({call_id:i,reason:"passenger_cancelled_tracking"})})}catch(g){console.warn("[Track] cancel-booking call failed",g)}}h({where_are_you:"Asked driver for location update",cancel_ride:"Ride cancellation sent",call_driver:"Call request sent to driver"}[e]||"Request sent")},Je=n.useCallback(async()=>{be(!0);let e=null;try{e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),e.getTracks().forEach(t=>t.stop())}catch(t){console.error("[Track] mic permission failed:",t);const a=(t==null?void 0:t.name)==="NotAllowedError"?"Microphone blocked — allow access in browser settings":(t==null?void 0:t.name)==="NotFoundError"?"No microphone found on this device":"Microphone unavailable";h(a,!0);return}try{await m.joinChannel(),h("🎙️ Voice channel ready — hold to talk")}catch(t){console.error("[Track] joinChannel failed:",t),h("Voice channel unavailable",!0)}},[m,h]),ie=n.useCallback(()=>{m.startTransmitting(),Y&&F("radio/ptt-state",{from:P,name:"Passenger",to:f,jobId:i,active:!0,ts:Date.now()})},[m,Y,F,P,f,i]),J=n.useCallback(()=>{m.stopTransmitting(),Y&&F("radio/ptt-state",{from:P,name:"Passenger",to:f,jobId:i,active:!1,ts:Date.now()})},[m,Y,F,P,f,i]),H=Xe({enabled:fe,onPress:ie,onRelease:J}),qe=s==="approaching"?"Driver approaching":s==="onboard"?"In transit":"Journey complete",Ve=s==="approaching"?"🚕":s==="onboard"?"🛣️":"🏁";return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
        .track-video-ad {
          position: relative;
          height: calc(180px + var(--safe-area-inset-top));
          padding-top: var(--safe-area-inset-top);
          background: #000; flex-shrink: 0; overflow: hidden;
        }
        .track-video-ad video {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }
        .track-video-ad-label {
          position: absolute; bottom: 8px; left: 12px;
          background: rgba(0,0,0,0.55); color: #fbbf24;
          padding: 4px 10px; border-radius: 6px;
          font-size: 12px; font-weight: 600; letter-spacing: 0.3px;
        }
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
          display: flex; gap: 6px; justify-content: center; max-width: 1200px; margin: 0 auto;
          flex-wrap: nowrap;
        }
        .track-btn {
          flex: 1 1 0; min-width: 0; padding: 10px 6px; border-radius: 12px;
          font-size: 13px; font-weight: 600; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 4px;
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
      `}),r.jsxs("div",{className:"track-app",children:[r.jsx("button",{className:"track-fullscreen-btn",onClick:Oe,title:pe?"Exit fullscreen":"Go fullscreen",children:pe?"✕":"⛶"}),s==="onboard"&&ze&&z.length>0?r.jsxs("div",{className:"track-video-ad",children:[r.jsx("video",{src:(ve=z[X])==null?void 0:ve.video_url,poster:((ke=z[X])==null?void 0:ke.poster_url)||void 0,autoPlay:!0,muted:!0,playsInline:!0,onEnded:()=>Ae(e=>(e+1)%z.length)},(ye=z[X])==null?void 0:ye.id),r.jsx("div",{className:"track-video-ad-label",children:(we=z[X])==null?void 0:we.title})]}):r.jsx("div",{className:"track-ad-banner",children:Te.map((e,t)=>r.jsx("div",{className:`track-ad-slide ${t===Se?"active":""}`,children:r.jsx("img",{src:e,alt:`Ad ${t+1}`})},t))}),r.jsxs("div",{className:"track-phase-bar",children:[r.jsx("span",{children:Ve}),r.jsx("span",{children:qe}),s==="onboard"&&N&&r.jsxs("span",{style:{opacity:.8,fontWeight:400},children:["→ ",C]})]}),r.jsx("div",{className:`track-info-bar ${le==="Arriving!"?"arriving":""}`,children:r.jsxs("div",{className:"track-info-container",children:[r.jsxs("div",{className:"track-info-item",children:[r.jsx("span",{className:"track-info-label",children:"🚖 Driver"}),r.jsx("span",{className:"track-info-value",children:Re})]}),r.jsx("div",{className:"track-info-divider"}),r.jsxs("div",{className:"track-info-item",children:[r.jsx("span",{className:"track-info-label",children:s==="onboard"?"🏁 To Dest":"📍 Distance"}),r.jsx("span",{className:"track-info-value",children:E&&s==="completed"?"Arrived!":E?"Here!":Ce})]}),r.jsx("div",{className:"track-info-divider"}),r.jsxs("div",{className:"track-info-item",children:[r.jsx("span",{className:"track-info-label",children:"⏱ ETA"}),r.jsx("span",{className:"track-info-value",children:E&&s==="completed"?"Complete!":E?"Arrived!":le})]})]})}),r.jsxs("div",{className:"track-map",children:[r.jsx("div",{ref:ee,style:{height:"100%",width:"100%"}}),E&&s==="completed"&&r.jsx("div",{className:"track-arrived-overlay",children:r.jsxs("div",{className:"track-arrived-card",children:[r.jsx("div",{className:"emoji",children:"🏁"}),r.jsx("h2",{children:"Journey Complete!"}),r.jsxs("p",{children:["You've arrived at ",C]}),r.jsx("p",{style:{marginTop:8,opacity:.8},children:"Thank you for travelling with us"}),w&&r.jsx("div",{className:"reg",children:w})]})}),E&&s!=="completed"&&!N&&r.jsx("div",{className:"track-arrived-overlay",children:r.jsxs("div",{className:"track-arrived-card",children:[r.jsx("div",{className:"emoji",children:"🚕"}),r.jsx("h2",{children:"Your taxi has arrived!"}),r.jsxs("p",{children:["Look out for ",I]}),w&&r.jsx("div",{className:"reg",children:w})]})})]}),r.jsx("div",{className:"track-controls",children:r.jsxs("div",{className:"track-btn-container",children:[s!=="completed"&&r.jsxs(r.Fragment,{children:[r.jsx("button",{className:"track-btn track-btn-primary",onClick:()=>oe("where_are_you"),children:"📍 Where?"}),r.jsx("button",{className:"track-btn track-btn-danger",onClick:()=>oe("cancel_ride"),children:"❌ Cancel"}),r.jsx("button",{className:"track-btn track-btn-secondary",onClick:()=>{oe("call_driver"),Je()},children:"📞 Call"})]}),r.jsx("button",{className:"track-btn track-btn-whatsapp",onClick:Fe,children:"💬 WhatsApp"}),Me&&r.jsx("button",{className:"track-btn track-btn-share",onClick:Ye,children:"📤 Share"})]})}),r.jsx("div",{className:`track-toast ${_?"show":""} ${_!=null&&_.error?"error":""}`,children:_==null?void 0:_.msg}),fe&&r.jsxs("div",{className:"track-voice-panel",children:[r.jsxs("div",{className:"track-voice-header",children:[r.jsxs("span",{className:"track-voice-title",children:["🎙️ Talk to ",I,r.jsx("span",{className:`track-voice-status ${m.connectedPeers.length>0||m.channelStatus==="subscribed"?"ok":(m.channelStatus==="disconnected","wait")}`,children:m.connectedPeers.length>0?"Driver online":m.channelStatus==="subscribed"?"Ready — hold to talk":m.channelStatus==="disconnected"?"Connection error":"Connecting…"})]}),r.jsx("button",{className:"track-voice-close",onClick:()=>be(!1),"aria-label":"Close",children:"✕"})]}),r.jsx("div",{className:`track-voice-state ${he?"remote":m.isTransmitting?"tx":""}`,children:he?`🔴 ${I} is speaking…`:m.isTransmitting?"🔴 You are transmitting…":"Hold the button to talk"}),r.jsxs("button",{className:`track-ptt-btn ${m.isTransmitting?"active":""}`,onMouseDown:ie,onMouseUp:J,onMouseLeave:J,onTouchStart:e=>{e.preventDefault(),ie()},onTouchEnd:e=>{e.preventDefault(),J()},onTouchCancel:J,onContextMenu:e=>e.preventDefault(),disabled:!1,children:[m.isTransmitting?"🎙️":"🎤",r.jsx("span",{children:"PTT"})]}),r.jsxs("div",{style:{marginTop:10,display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,fontSize:11,color:"#888"},children:[r.jsxs("span",{children:["🎛️ BT button:"," ",r.jsx("code",{style:{color:"#a0e4ff"},children:H.boundKey})]}),H.learning?r.jsxs("span",{style:{color:"#fbbf24"},children:["Press your button now…"," ",r.jsx("button",{type:"button",onClick:H.cancelLearning,style:{background:"transparent",border:"1px solid #444",color:"#ccc",borderRadius:6,padding:"2px 6px",cursor:"pointer"},children:"Cancel"})]}):r.jsx("button",{type:"button",onClick:H.startLearning,style:{background:"#1a1a1a",border:"1px solid #444",color:"#ccc",borderRadius:6,padding:"2px 8px",cursor:"pointer"},children:"Pair button"})]})]})]})]})}export{it as default};
