(() => {
  'use strict';
  const sampleApps = [
    {id:'app-demo-1',name:'Telegram Mini App Bot',version:'v2.8.0',category:'Android',size:'28.5 MB',downloads:1420,rating:'4.9',description:'Ứng dụng nhắn tin bảo mật và quản lý Bot Telegram tự động.',changelog:'Cập nhật kết nối Webhook Cloudflare Workers D1.',icon:'✈',tone:'tone-cyan'},
    {id:'app-demo-2',name:'Focus Notes',version:'v1.4.2',category:'Tools',size:'18 MB',downloads:890,rating:'4.8',description:'Ghi chú nhanh, sắp xếp ý tưởng và tập trung vào công việc quan trọng.',changelog:'Cải thiện đồng bộ và hiệu suất.',icon:'✎',tone:'tone-violet'},
    {id:'app-demo-3',name:'Pixel Garden',version:'v2.1.0',category:'Games',size:'96 MB',downloads:2340,rating:'4.9',description:'Trồng khu vườn nhỏ của riêng bạn trong trò chơi thư giãn đầy màu sắc.',changelog:'Thêm khu vườn mùa thu và vật phẩm mới.',icon:'✿',tone:'tone-mint'},
    {id:'app-demo-4',name:'Studio Canvas',version:'v3.0.1',category:'Windows',size:'64 MB',downloads:1580,rating:'4.7',description:'Bộ công cụ sáng tạo gọn nhẹ dành cho hình ảnh và nội dung số.',changelog:'Thêm phím tắt và xuất ảnh chất lượng cao.',icon:'◩',tone:'tone-orange'},
    {id:'app-demo-5',name:'Soundwave',version:'v1.8.5',category:'Android',size:'42 MB',downloads:720,rating:'4.6',description:'Khám phá playlist và thưởng thức âm nhạc theo tâm trạng.',changelog:'Tối ưu phát nhạc nền.',icon:'♫',tone:'tone-pink'},
    {id:'app-demo-6',name:'Quick Transfer',version:'v1.2.0',category:'Tools',size:'12 MB',downloads:612,rating:'4.8',description:'Chia sẻ tệp giữa các thiết bị trong cùng mạng một cách đơn giản.',changelog:'Sửa lỗi kết nối trên một số thiết bị.',icon:'⇄',tone:'tone-cyan'},
    {id:'app-demo-7',name:'Skyline Racer',version:'v1.0.3',category:'Games',size:'125 MB',downloads:3190,rating:'4.9',description:'Đua xe tốc độ cao qua những cung đường thành phố rực rỡ.',changelog:'Cân bằng đường đua và cải thiện điều khiển.',icon:'➤',tone:'tone-violet'},
    {id:'app-demo-8',name:'Window Manager',version:'v2.3.0',category:'Windows',size:'9 MB',downloads:455,rating:'4.5',description:'Sắp xếp cửa sổ làm việc và tạo bố cục màn hình theo ý muốn.',changelog:'Thêm bố cục đa màn hình.',icon:'▦',tone:'tone-mint'}
  ];
  const grid = document.getElementById('appGrid');
  if (!grid) return;
  let apps = [];
  let selectedCategory = 'all';
  const search = document.getElementById('searchInput');
  const count = document.getElementById('catalogCount');
  const empty = document.getElementById('emptyState');
  const dialog = document.getElementById('appDialog');
  const toast = document.getElementById('toast');
  const iconTones = ['','tone-mint','tone-orange','tone-violet','tone-cyan','tone-pink'];
  const safeText = (value, fallback='') => typeof value === 'string' || typeof value === 'number' ? String(value) : fallback;
  async function getApps(){
    try {
      const response = await fetch('/api/apps', {headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('API unavailable');
      const result = await response.json();
      if (Array.isArray(result) && result.length) return result;
    } catch (_) { /* Static hosting has no Node API; show demo catalog. */ }
    return sampleApps;
  }
  function render(){
    const query = (search?.value || '').trim().toLocaleLowerCase('vi');
    const visible = apps.filter(app => {
      const matchesCategory = selectedCategory === 'all' || safeText(app.category) === selectedCategory;
      const haystack = `${safeText(app.name)} ${safeText(app.description)} ${safeText(app.category)}`.toLocaleLowerCase('vi');
      return matchesCategory && haystack.includes(query);
    });
    grid.replaceChildren();
    count.textContent = `${visible.length} ứng dụng`;
    empty.hidden = visible.length > 0;
    for (const [index, app] of visible.entries()) {
      const card = document.createElement('article'); card.className='app-card';
      const top = document.createElement('div'); top.className='app-card-top';
      const icon = document.createElement('div'); icon.className=`app-icon ${iconTones[index % iconTones.length]}`; icon.textContent=safeText(app.icon,'✦'); icon.setAttribute('aria-hidden','true');
      const titleWrap=document.createElement('div'); titleWrap.className='app-title-wrap';
      const title=document.createElement('h3'); title.className='app-title'; title.textContent=safeText(app.name,'Ứng dụng');
      const category=document.createElement('div'); category.className='app-category'; category.textContent=safeText(app.category,'Ứng dụng');
      titleWrap.append(title,category); top.append(icon,titleWrap);
      const desc=document.createElement('p'); desc.className='app-description'; desc.textContent=safeText(app.description,'Chưa có mô tả cho ứng dụng này.');
      const bottom=document.createElement('div'); bottom.className='app-card-bottom';
      const rating=document.createElement('span'); rating.className='app-rating'; rating.innerHTML='<b>★</b> '; rating.append(document.createTextNode(safeText(app.rating,'—')));
      const version=document.createElement('span'); version.className='app-version'; version.textContent=`${safeText(app.version,'')} · ${safeText(app.size,'')}`;
      bottom.append(rating,version);
      const button=document.createElement('button'); button.className='card-details'; button.type='button'; button.textContent='Xem chi tiết →'; button.addEventListener('click',()=>showDetails(app,index));
      card.append(top,desc,bottom,button); grid.append(card);
    }
  }
  function showDetails(app,index){
    document.getElementById('dialogTitle').textContent=safeText(app.name,'Ứng dụng');
    document.getElementById('dialogCategory').textContent=safeText(app.category,'ỨNG DỤNG').toLocaleUpperCase('vi');
    document.getElementById('dialogMeta').textContent=`${safeText(app.version,'')} · ${safeText(app.size,'')} · ★ ${safeText(app.rating,'—')}`;
    document.getElementById('dialogDescription').textContent=safeText(app.description,'Chưa có mô tả cho ứng dụng này.');
    document.getElementById('dialogChangelog').textContent=safeText(app.changelog,'Chưa có ghi chú phát hành.');
    const icon=document.getElementById('dialogIcon'); icon.className=`app-icon dialog-icon ${iconTones[index % iconTones.length]}`; icon.textContent=safeText(app.icon,'✦');
    const link=document.getElementById('dialogDownload');
    link.href=app.id ? `/api/download/${encodeURIComponent(app.id)}` : safeText(app.filename,'#');
    link.onclick=()=>{ if(link.getAttribute('href')==='#') {showToast('Chưa có tệp tải xuống cho ứng dụng này.');return false;} return true; };
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open','');
  }
  function showToast(message){toast.textContent=message;toast.classList.add('show');window.setTimeout(()=>toast.classList.remove('show'),2600);}
  document.querySelectorAll('.category-chip').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.category-chip').forEach(item=>item.classList.remove('active'));button.classList.add('active');selectedCategory=button.dataset.filter||'all';render();}));
  search?.addEventListener('input',render);
  document.getElementById('dialogClose')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  document.getElementById('currentYear').textContent=new Date().getFullYear();
  getApps().then(data=>{apps=data.map((app,index)=>({...app,icon:app.icon||['✈','✎','✿','◩','♫','⇄'][index%6]}));render();});
})();
