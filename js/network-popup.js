/* Newsletter pop-up. Signs people up to the Mailchimp audience right in the pop-up. Shows once per visitor. */
(function(){
  var MC='https://mc.us1.list-manage.com/subscribe/post-json?u=636f7ebe24e44ab5c997ef44e&id=52adfa33ed&f_id=004cc1e1f0';
  var BOT='b_636f7ebe24e44ab5c997ef44e_1937583';
  var KEY='fwbNetworkPopupSeen', IMG='images/photos/p12.jpg';
  function seen(){ try{ return localStorage.getItem(KEY)==='1'; }catch(e){ return false; } }
  function mark(){ try{ localStorage.setItem(KEY,'1'); }catch(e){} }
  if(seen()) return;
  var check='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0064f0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:2px"><polyline points="20 6 9 17 4 12"/></svg>';
  function item(t){ return '<li style="display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.45">'+check+'<span>'+t+'</span></li>'; }
  function build(){
    var css=document.createElement('style');
    css.textContent='.fwbpop-card{display:flex;width:100%;max-width:860px;min-height:460px;border-radius:16px;overflow:hidden;background:#fdfbd4;box-shadow:0 24px 70px rgba(0,0,0,.35)}'+
      '.fwbpop-img{flex:1 1 45%;min-width:0;background:#1c1814 center 35%/cover no-repeat}'+
      '.fwbpop-body{position:relative;flex:1 1 55%;box-sizing:border-box;padding:48px 40px 32px;display:flex;flex-direction:column;justify-content:center;gap:16px;color:#1c1814;font-family:Geist,Inter,system-ui,sans-serif}'+
      '.fwbpop-body input{box-sizing:border-box;width:100%;min-height:52px;padding:14px 16px;border:1.5px solid #1c1814;border-radius:8px;background:#fff;color:#1c1814;font:400 16px Geist,Inter,system-ui,sans-serif}'+
      '.fwbpop-body input:focus{outline:3px solid #0064f0;outline-offset:1px}'+
      '.fwbpop-btn{width:100%;min-height:52px;border:0;border-radius:8px;background:#0064f0;color:#ffffff;font:700 16px Geist,Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}'+
      '.fwbpop-btn:hover{background:#0050c0}.fwbpop-btn[disabled]{opacity:.6;cursor:wait}'+
      '@media (max-width:680px){.fwbpop-img{display:none}.fwbpop-card{max-width:440px;min-height:0}.fwbpop-body{padding:44px 24px 24px}}';
    document.head.appendChild(css);
    var wrap=document.createElement('div');
    wrap.setAttribute('role','dialog'); wrap.setAttribute('aria-modal','true'); wrap.setAttribute('aria-labelledby','fwbNetTitle');
    wrap.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(28,24,20,.65);display:flex;align-items:center;justify-content:center;padding:20px';
    wrap.innerHTML=
      '<div class="fwbpop-card">'+
        '<div class="fwbpop-img" style="background-image:url('+IMG+')" role="img" aria-label="Two Founders Without Borders participants holding a certificate"></div>'+
        '<div class="fwbpop-body">'+
          '<button type="button" data-x aria-label="Close" style="position:absolute;top:14px;right:14px;width:44px;height:44px;border:1.5px solid #1c1814;border-radius:999px;background:transparent;color:#1c1814;cursor:pointer;font-size:22px;line-height:1">&times;</button>'+
          '<p style="margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#0064f0">Stay updated</p>'+
          '<h2 id="fwbNetTitle" style="font-family:Geist,Inter,system-ui,sans-serif;margin:0;font-size:34px;line-height:1.08;letter-spacing:-.02em;font-weight:700;color:#1c1814;padding-right:40px">Subscribe to our newsletter</h2>'+
          '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px">'+
            item('New scholarships and funding deadlines')+
            item('Work abroad and internship opportunities')+
            item('First look at upcoming trips 🌍')+
          '</ul>'+
          '<form novalidate style="display:flex;flex-direction:column;gap:10px;margin-top:4px">'+
            '<label for="fwbNetEmail" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Email address</label>'+
            '<input id="fwbNetEmail" type="email" name="EMAIL" required autocomplete="email" placeholder="Email address">'+
            '<input type="text" name="'+BOT+'" tabindex="-1" aria-hidden="true" style="position:absolute;left:-5000px" value="">'+
            '<button type="submit" class="fwbpop-btn">Sign me up</button>'+
            '<p data-msg role="status" aria-live="polite" style="margin:0;min-height:20px;font-size:14px;line-height:1.4"></p>'+
          '</form>'+
          '<button type="button" data-x style="align-self:center;background:none;border:0;color:#3a322a;font-size:14px;cursor:pointer;padding:6px;font-family:inherit">No thanks</button>'+
        '</div>'+
      '</div>';
    function close(){ mark(); wrap.remove(); document.removeEventListener('keydown',esc); }
    function esc(e){ if(e.key==='Escape') close(); }
    wrap.addEventListener('click',function(e){ if(e.target===wrap || (e.target.closest && e.target.closest('[data-x]'))) close(); });
    var form=wrap.querySelector('form'), input=form.querySelector('#fwbNetEmail'), btn=form.querySelector('button'), msg=form.querySelector('[data-msg]');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var email=input.value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ msg.style.color='#b42318'; msg.textContent='Please enter a valid email address.'; input.focus(); return; }
      btn.disabled=true; btn.textContent='Signing you up…'; msg.textContent='';
      var cb='fwbMc'+Date.now(), s=document.createElement('script');
      var done=function(ok,text){ try{ delete window[cb]; }catch(x){ window[cb]=undefined; } s.remove();
        if(ok){ mark(); form.innerHTML='<p style="margin:0;font-size:18px;font-weight:600">You’re in! 🎉</p><p style="margin:4px 0 0;font-size:15px;color:#3a322a">Check your inbox for new opportunities from Founders Without Borders.</p>'; setTimeout(close,3500); }
        else { btn.disabled=false; btn.textContent='Sign me up'; msg.style.color='#b42318'; msg.textContent=text; } };
      window[cb]=function(r){
        var t=(r&&r.msg||'').replace(/^\d+\s*-\s*/,'').replace(/<[^>]*>/g,'');
        if(r&&r.result==='success') done(true);
        else if(/already subscribed/i.test(t)) done(true);
        else done(false, t || 'Something went wrong. Please try again.');
      };
      s.onerror=function(){ done(false,'Something went wrong. Please try again.'); };
      s.src=MC+'&EMAIL='+encodeURIComponent(email)+'&'+BOT+'=&c='+cb;
      document.body.appendChild(s);
    });
    document.addEventListener('keydown',esc);
    document.body.appendChild(wrap);
    input.focus();
  }
  function start(){ setTimeout(build,4000); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
