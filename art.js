/* Small woodcut-style stage props. All coordinates in local viewBox units. */
const ink='#092d32', gold='#ffca67', ivory='#ffedc9', red='#e9563f', sea='#5ba99a';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const grp=(t,a)=>'<g transform="'+t+'">'+a+'</g>';
const put=(a,x,y,s=1,r=0)=>grp('translate('+x+' '+y+') rotate('+r+') scale('+s+')',a);
const pat=(d,f='none',s='none',w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,f,s='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const star=pat('M0 -14 Q2 -1 10 0 Q1 2 0 14 Q-2 2 -10 0 Q-2 -1 0 -14',ivory);
const sun=many(18,i=>grp('rotate('+i*20+')',pat('M0 0 L-38 -185 L30 -185 Z','#ffe6a11f')));
const sparks=many(28,i=>put(star,(i*127+48)%229+5,(i*57+57)%195+9,.18+i%4*.14));
const wolf=pat('M-29 34L-67 60L-52 61L-57 74L-8 52 M-32 31Q-14 44 31 30L32 53Q0 66 -34 52Z',red,ink,3)+
pat('M-42 -7L-49 -54Q-50 -63 -39 -56L-12 -33Q0 -36 12 -33L40 -58Q48 -63 47 -50L42 -7L59 11L49 10L58 22L41 22Q35 44 0 48Q-27 48 -42 23L-59 22L-50 12L-61 12Z','#427c76',ink,3)+
pat('M-41 -43L-36 -15L-22 -26Z M39 -43L35 -15L21 -25Z','#f49473')+
pat('M-46 6Q-24 -8 -9 17L0 23L9 17Q26 -8 46 6Q37 39 0 45Q-36 39 -46 6',ivory)+
pat('M-22 2Q-16 -7 -10 2M10 2Q16 -7 22 2M0 21Q-6 33 -15 25M0 21Q6 33 15 25','none',ink,3)+
pat('M-9 15Q0 12 9 15Q8 22 0 23Q-8 22 -9 15',ink)+dot(-31,13,5,'#f7946a')+dot(31,13,5,'#f7946a')+
pat('M-31 -30L-7 -78L15 -33Q-5 -26 -31 -30',red,ink,3)+pat('M-23 -44L4 -53L8 -45L-27 -36',gold)+dot(-7,-78,7,gold,ink,2);
const keeper=dot(0,0,76,ink,gold,2)+dot(0,0,70,'#23625f',gold,1)+many(12,i=>grp('rotate('+i*30+')',dot(0,-62,1.7,gold)))+wolf+put(star,63,-36,.83)+put(star,-65,24,.6);
const pieces=[dot(0,0,21,red,ink,3)+pat('M-13 -6Q-9 -15 -3 -14','none',ivory,4),pat('M-19 -19H19V19H-19Z',sea,ink,3)+pat('M-12 0V-12H0','none',ivory,3),pat('M0 -25L24 16H-24Z',gold,ink,3)+pat('M-11 6L0 -14','none',ivory,3)];
const balloon=pat('M1 38Q-11 54 2 73T-3 111','none',ivory,1.7)+pat('M-4 39L0 29L5 39Z M0 33 C-34 18 -35 -30 0 -30C35 -30 34 18 0 33',red,ink,2.7)+pat('M-16 -5Q-15 -16 -6 -19','none',ivory,4);
const bang=many(11,i=>grp('rotate('+i*360/11+')',pat('M-10 -30 L-8 -90L11 -31Z',gold)))+dot(0,0,42,gold);
const crocodile=pat('M-52 19Q-39 -1 -27 -12L-16 -35L-1 -19L12 -32L27 -6','#47715a',ink,3)+
pat('M-53 4Q-50 -51 -19 -29L0 -20Q36 -53 50 0Q79 29 30 47Q-8 62 -46 44Q-79 24 -53 4','#94bc5d',ink,3)+
dot(-32,-10,14,ivory)+dot(30,-10,14,ivory)+dot(-29,-9,9,ink)+dot(27,-9,9,ink)+dot(-32,-12,3,ivory)+dot(24,-12,3,ivory)+
pat('M-63 21 Q-59 -2 0 0Q68 -3 61 23Q58 55 0 56Q-61 55 -63 21','#b7d672',ink,3)+
pat('M-54 23Q0 35 54 23Q5 77 -54 23',ink)+pat('M-34 27L-29 35L-25 28M24 28L30 36L33 27',ivory)+dot(-9,12,3,ink)+dot(9,12,3,ink);
const can=pat('M-44 -39L-45 37Q-43 56 0 58Q42 56 45 39L44 -39Z','#aac4b1',ink,3)+
pat('M-44 -25Q-8 -5 44 -24V29Q0 50 -44 28Z',red,ink,2)+
pat('M-44 -39C-45 -72 45 -72 44 -39C44 -15 -44 -15 -44 -39Z',ivory,ink,3)+
pat('M-35 -40C-33 -56 35 -56 35 -40C34 -24 -35 -24 -35 -40',ink)+
pat('M-40 -45Q-67 -93 -42 -94L-30 -86L-23 -99L-12 -87L6 -95L16 -81L25 -87L36 -51Q-9 -67 -40 -45','#89aca4',ink,3)+
pat('M-38 -43L-28 -31L-16 -40L-5 -27L7 -38L17 -28L31 -44L38 -32Q5 -12 -38 -31Z','#c0643f')+
pat('M-26 9Q-9 -10 13 6L27 -2V20L12 12Q-7 31 -26 9Z',ivory)+dot(-13,8,2,ink)+
pat('M-43 24L-32 19L-29 34L-13 40L-21 54L-41 46Z M38 -23L31 -7L43 -11V-24Z','#924326');
const wave=many(5,i=>pat('M-20 '+(148+13*i)+'q15 -13 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0v80H-20',i%2?'#266768':'#174852','#79bfa8',2));
const tent=pat('M0 0H75Q65 65 9 106Q26 154 42 231H0Z M240 0H165Q175 65 231 106Q214 154 198 231H240Z','#a03831',ink,3)+pat('M32 0Q32 73 9 106Q54 67 55 0 M208 0Q208 73 231 106Q186 67 185 0',red)+pat('M0 101L20 111M240 101L220 111','none',gold,6);
const art={
 keeper:grp('translate(84 86)',keeper),
 chaos:put(sun,123,108)+sparks+put(bang,119,99,.93,3)+put(balloon,173,73,1.2,19)+put(pieces[1],75,68,.92,18)+put(pieces[2],115,118,1.41,43)+put(pieces[0],190,169,.68)+put(wolf,56,175,.74,13),
 river:dot(163,55,26,ivory)+sparks+pat('M0 102Q57 21 111 89Q157 58 191 83L240 50V220H0','#31625d')+pat('M0 96Q52 80 129 127Q180 80 240 90V220H0','#0d4243')+wave+put(crocodile,113,127,1.01,-7)+put(wave,0,55)+many(11,i=>dot((51*i+23)%238,96+(i*29)%91,1.7,gold)),
 tin:put(sun,126,96)+sparks+dot(169,55,28,gold)+wave+pat('M70 -6Q87 65 112 73Q133 90 138 63','none',ink,2)+put(can,126,130,1.04,13)+put(star,65,113,1)+put(star,180,150,.7),
 classic:put(sun,120,105)+sparks+tent+pat('M73 170Q141 -74 165 170Q68 -74 73 170','none',ivory,1.7)+put(pieces[1],157,126,1.03,-21)+put(pieces[2],119,65,1.16,7)+put(pieces[0],79,136)+pat('M54 177Q120 189 188 177M67 189Q120 201 174 189','none',gold,2)
};
for(const el of document.querySelectorAll('[data-art]')){
 const key=el.dataset.art,header=key==='keeper';
 el.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="'+(header?'0 0 168 168':'0 0 240 215')+'" stroke-linecap="round" stroke-linejoin="round">'+(header?'':'<rect width="240" height="215" fill="'+({chaos:'#bb4336',river:'#11344b',tin:'#397c77',classic:'#203d43'})[key]+'"/>')+art[key]+'</svg>');
}
