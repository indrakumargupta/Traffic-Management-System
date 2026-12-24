/* FlowGrid demo data. All records are simulated and stored locally. */
window.initialIntersections = [
 {id:1,name:"Hazratganj Junction",city:"Lucknow",vehicles:1420,density:82,phase:"green",status:"Operational"},
 {id:2,name:"Gomti Nagar Crossing",city:"Lucknow",vehicles:1880,density:94,phase:"red",status:"Operational"},
 {id:3,name:"Charbagh Crossing",city:"Lucknow",vehicles:980,density:58,phase:"yellow",status:"Operational"},
 {id:4,name:"Alambagh Junction",city:"Lucknow",vehicles:760,density:42,phase:"green",status:"Operational"},
 {id:5,name:"Indira Nagar Square",city:"Lucknow",vehicles:1130,density:67,phase:"green",status:"Operational"},
 {id:6,name:"Connaught Place",city:"Delhi",vehicles:2100,density:91,phase:"red",status:"Operational"},
 {id:7,name:"India Gate Circle",city:"Delhi",vehicles:920,density:49,phase:"green",status:"Operational"},
 {id:8,name:"Karol Bagh Crossing",city:"Delhi",vehicles:1310,density:73,phase:"yellow",status:"Operational"},
 {id:9,name:"Bandra Junction",city:"Mumbai",vehicles:1760,density:88,phase:"red",status:"Operational"},
 {id:10,name:"Dadar Circle",city:"Mumbai",vehicles:1510,density:79,phase:"yellow",status:"Operational"},
 {id:11,name:"Marine Drive",city:"Mumbai",vehicles:680,density:35,phase:"green",status:"Operational"},
 {id:12,name:"Andheri East",city:"Mumbai",vehicles:1190,density:64,phase:"green",status:"Maintenance"},
 {id:13,name:"MG Road Junction",city:"Bengaluru",vehicles:1640,density:85,phase:"red",status:"Operational"},
 {id:14,name:"Silk Board Crossing",city:"Bengaluru",vehicles:1950,density:96,phase:"red",status:"Operational"},
 {id:15,name:"Whitefield Main Rd",city:"Bengaluru",vehicles:870,density:46,phase:"green",status:"Operational"},
 {id:16,name:"Hebbal Flyover",city:"Bengaluru",vehicles:1040,density:61,phase:"yellow",status:"Operational"},
 {id:17,name:"MI Road Crossing",city:"Jaipur",vehicles:730,density:39,phase:"green",status:"Operational"},
 {id:18,name:"Tonk Road Junction",city:"Jaipur",vehicles:990,density:55,phase:"yellow",status:"Operational"}
];
window.initialViolations = [
 {id:"VG-2401",vehicle:"UP32 KL 4821",type:"Signal jumping",location:"Hazratganj, Lucknow",date:"24 Dec 2026",fine:1000,status:"Pending"},
 {id:"VG-2402",vehicle:"DL8C AB 1190",type:"Overspeeding",location:"Connaught Place, Delhi",date:"24 Dec 2026",fine:2000,status:"Pending"},
 {id:"VG-2403",vehicle:"MH02 EF 7721",type:"No helmet",location:"Bandra, Mumbai",date:"23 Dec 2026",fine:500,status:"Resolved"},
 {id:"VG-2404",vehicle:"KA03 MN 6200",type:"Wrong lane",location:"MG Road, Bengaluru",date:"23 Dec 2026",fine:1500,status:"Pending"},
 {id:"VG-2405",vehicle:"UP32 PQ 9044",type:"Signal jumping",location:"Gomti Nagar, Lucknow",date:"22 Dec 2026",fine:1000,status:"Resolved"},
 {id:"VG-2406",vehicle:"RJ14 CD 2218",type:"Overspeeding",location:"MI Road, Jaipur",date:"22 Dec 2026",fine:2000,status:"Pending"}
];
window.initialAlerts = [
 {type:"danger",title:"Heavy congestion detected",detail:"Gomti Nagar Crossing · Lucknow",time:"2 min ago"},
 {type:"warning",title:"Signal cycle adjusted",detail:"Charbagh Crossing · Lucknow",time:"8 min ago"},
 {type:"info",title:"Maintenance scheduled",detail:"Andheri East · Mumbai",time:"18 min ago"},
 {type:"warning",title:"Traffic volume rising",detail:"Silk Board Crossing · Bengaluru",time:"26 min ago"}
];