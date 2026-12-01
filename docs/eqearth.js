/* Equal Earth projection (EPSG:8857) for Leaflet.
   Šavrič, Patterson and Jenny (2018). Formulas as in d3-geo's geoEqualEarth.
   Scaled so that zoom levels match the standard web map at the equator. */
(function(){
  var A1=1.340264,A2=-0.081106,A3=0.000893,A4=0.003796,M=Math.sqrt(3)/2,D=Math.PI/180;
  function fwd(lam,phi){var l=Math.asin(M*Math.sin(phi)),l2=l*l,l6=l2*l2*l2;
    return [lam*Math.cos(l)/(M*(A1+3*A2*l2+l6*(7*A3+9*A4*l2))), l*(A1+A2*l2+l6*(A3+A4*l2))];}
  function inv(x,y){var l=y,l2=l*l,l6=l2*l2*l2;
    for(var i=0;i<12;i++){var fy=l*(A1+A2*l2+l6*(A3+A4*l2))-y,fp=A1+3*A2*l2+l6*(7*A3+9*A4*l2),d=fy/fp;l-=d;l2=l*l;l6=l2*l2*l2;if(Math.abs(d)<1e-12)break;}
    return [M*x*(A1+3*A2*l2+l6*(7*A3+9*A4*l2))/Math.cos(l), Math.asin(Math.max(-1,Math.min(1,Math.sin(l)/M)))];}
  var proj={
    project:function(ll){var p=fwd(ll.lng*D,Math.max(-89.99,Math.min(89.99,ll.lat))*D);return L.point(p[0],p[1]);},
    unproject:function(pt){var r=inv(pt.x,pt.y);return L.latLng(r[1]/D,r[0]/D);},
    bounds:L.bounds([-2.71,-1.32],[2.71,1.32])
  };
  var k=1/(2*Math.PI*fwd(1,0)[0]);
  L.CRS.EqualEarth=L.extend({},L.CRS.Earth,{
    code:'EPSG:8857',projection:proj,
    transformation:new L.Transformation(k,0.5,-k,0.5),
    infinite:false
  });
})();
