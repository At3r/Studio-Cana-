document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Nutrition: rough illustrative food values, not a dietary prescription.
  const foods = {
    "banana": {kcal:89, protein:1.1, carbs:22.8, fat:0.3},
    "ovo": {kcal:78, protein:6.3, carbs:0.6, fat:5.3},
    "arroz cozido": {kcal:130, protein:2.7, carbs:28.2, fat:0.3},
    "feijão cozido": {kcal:76, protein:4.8, carbs:13.6, fat:0.5},
    "frango grelhado": {kcal:165, protein:31, carbs:0, fat:3.6},
    "maçã": {kcal:52, protein:0.3, carbs:13.8, fat:0.2},
    "iogurte natural": {kcal:61, protein:3.5, carbs:4.7, fat:3.3},
    "pão francês": {kcal:140, protein:4.5, carbs:28, fat:1.5},
    "aveia": {kcal:389, protein:16.9, carbs:66.3, fat:6.9},
    "leite integral": {kcal:61, protein:3.2, carbs:4.8, fat:3.3}
  };
  const foodForm = $("#food-form");
  if (foodForm) {
    const renderFoods = () => {
      const items = readStore("sc_foods", []);
      const total = items.reduce((a,x)=>({kcal:a.kcal+x.kcal,protein:a.protein+x.protein,carbs:a.carbs+x.carbs,fat:a.fat+x.fat}), {kcal:0,protein:0,carbs:0,fat:0});
      $("#food-list").innerHTML = items.length ? items.map((x,i)=>`<div class="list-item"><div><strong>${escapeHTML(x.name)}</strong><div class="muted">${x.grams} g · ${Math.round(x.kcal)} kcal</div></div><button class="danger" data-remove-food="${i}" aria-label="Remover ${escapeHTML(x.name)}">Remover</button></div>`).join("") : `<div class="empty">Ainda não há alimentos registrados.</div>`;
      $("#food-kcal").textContent = Math.round(total.kcal);
      $("#food-protein").textContent = total.protein.toFixed(1)+" g";
      $("#food-carbs").textContent = total.carbs.toFixed(1)+" g";
      $("#food-fat").textContent = total.fat.toFixed(1)+" g";
      const goal = Math.max(1, Number($("#kcal-goal").value)||2000);
      $("#kcal-progress").style.width = Math.min(100, total.kcal/goal*100)+"%";
      $("#kcal-progress-label").textContent = `${Math.round(total.kcal)} de ${goal} kcal (estimativa)`;
      $$("[data-remove-food]").forEach(b=>b.addEventListener("click",()=>{items.splice(Number(b.dataset.removeFood),1);writeStore("sc_foods",items);renderFoods();}));
    };
    foodForm.addEventListener("submit", e=>{
      e.preventDefault();
      const name = $("#food-name").value;
      const grams = Number($("#food-grams").value);
      const base = foods[name];
      if (!base || grams<=0) return;
      const factor=grams/100;
      const items=readStore("sc_foods",[]);
      items.push({name,grams,kcal:base.kcal*factor,protein:base.protein*factor,carbs:base.carbs*factor,fat:base.fat*factor});
      writeStore("sc_foods",items); foodForm.reset(); $("#food-grams").value=100; renderFoods();
    });
    $("#kcal-goal").addEventListener("input",renderFoods);
    $("#clear-foods").addEventListener("click",()=>{writeStore("sc_foods",[]);renderFoods();});
    renderFoods();
  }

  const imcForm = $("#imc-form");
  if(imcForm) imcForm.addEventListener("submit",e=>{
    e.preventDefault();
    const weight=Number($("#weight").value), height=Number($("#height").value)/100;
    const out=$("#imc-result");
    if(weight<=0 || height<=0){out.textContent="Informe peso e altura válidos.";return;}
    const imc=weight/(height*height);
    let label = "Resultado para interpretação profissional";
    if(imc<18.5) label="Faixa abaixo de 18,5 (adultos)";
    else if(imc<25) label="Faixa de 18,5 a 24,9 (adultos)";
    else if(imc<30) label="Faixa de 25 a 29,9 (adultos)";
    else label="Faixa de 30 ou mais (adultos)";
    out.innerHTML=`<strong>Seu IMC: ${imc.toFixed(1).replace(".",",")}</strong><p>${label}</p><p class="muted">O IMC não mede diretamente gordura ou músculos. Em menores de 20 anos, a avaliação depende da idade e do sexo e não deve usar estas faixas adultas.</p>`;
  });

  const cartEl=$("#cart-items");
  if(cartEl){
    const products=[
      {id:"garrafa",name:"Garrafa Studio Canaã",price:29.9,desc:"Garrafa reutilizável."},
      {id:"camiseta",name:"Camiseta da academia",price:59.9,desc:"Camiseta esportiva demonstrativa."},
      {id:"toalha",name:"Toalha de treino",price:24.9,desc:"Toalha compacta."},
      {id:"faixa",name:"Faixa elástica",price:34.9,desc:"Acessório para exercícios."},
      {id:"bolsa",name:"Bolsa esportiva",price:89.9,desc:"Bolsa para levar os equipamentos."},
      {id:"shaker",name:"Coqueteleira",price:22.9,desc:"Coqueteleira reutilizável."}
    ];
    const cart=()=>readStore("sc_cart",[]);
    const renderCart=()=>{
      const c=cart();
      cartEl.innerHTML=c.length?c.map((x,i)=>`<div class="list-item"><div><strong>${escapeHTML(x.name)}</strong><div class="muted">${money(x.price)} · qtd. ${x.qty}</div></div><div><button class="secondary" data-minus="${i}" aria-label="Diminuir quantidade">−</button> <button class="secondary" data-plus="${i}" aria-label="Aumentar quantidade">+</button></div></div>`).join(""):`<div class="empty">Seu carrinho está vazio.</div>`;
      $("#cart-total").textContent=money(c.reduce((sum,x)=>sum+x.price*x.qty,0));
      $$("[data-minus]").forEach(b=>b.addEventListener("click",()=>{const a=cart();a[+b.dataset.minus].qty--;writeStore("sc_cart",a.filter(x=>x.qty>0));renderCart();}));
      $$("[data-plus]").forEach(b=>b.addEventListener("click",()=>{const a=cart();a[+b.dataset.plus].qty++;writeStore("sc_cart",a);renderCart();}));
    };
    $("#products").innerHTML=products.map(p=>`<article class="card"><div class="card-body"><span class="badge">Studio Canaã</span><h3 style="margin-top:.8rem">${p.name}</h3><p>${p.desc}</p><div class="list-item"><strong>${money(p.price)}</strong><button data-add="${p.id}">Adicionar</button></div></div></article>`).join("");
    $$("[data-add]").forEach(b=>b.addEventListener("click",()=>{const p=products.find(x=>x.id===b.dataset.add);const c=cart();const found=c.find(x=>x.id===p.id);if(found)found.qty++;else c.push({...p,qty:1});writeStore("sc_cart",c);renderCart();}));
    $("#checkout").addEventListener("click",()=>alert("Demonstração: nenhum pagamento foi realizado. Conecte um backend seguro para pedidos reais."));
    $("#clear-cart").addEventListener("click",()=>{writeStore("sc_cart",[]);renderCart();});
    renderCart();
  }

  const loginForm=$("#login-form");
  if(loginForm){
    const renderUser=()=>{
      const user=readStore("sc_demo_user",null);
      $("#login-status").innerHTML=user?`Sessão demonstrativa ativa: <strong>${escapeHTML(user.name)}</strong>. <button id="logout" class="secondary">Sair</button>`:"Nenhum usuário conectado neste navegador.";
      const logout=$("#logout");if(logout)logout.addEventListener("click",()=>{localStorage.removeItem("sc_demo_user");renderUser();});
    };
    loginForm.addEventListener("submit",e=>{
      e.preventDefault();
      const name=$("#user-name").value.trim(), email=$("#user-email").value.trim(), pass=$("#user-password").value;
      if(pass.length<6){$("#login-feedback").textContent="Use pelo menos 6 caracteres para esta demonstração.";return;}
      // Deliberately do not save password. This is not real authentication.
      writeStore("sc_demo_user",{name,email});
      $("#login-feedback").textContent="Perfil demonstrativo criado neste navegador. Não use senha real; não existe autenticação segura nesta versão.";
      loginForm.reset();renderUser();
    });
    renderUser();
  }

  const suggestionForm=$("#suggestion-form");
  if(suggestionForm){
    suggestionForm.addEventListener("submit",e=>{
      e.preventDefault();
      const list=readStore("sc_suggestions",[]);
      list.unshift({category:$("#suggestion-category").value,text:$("#suggestion-text").value.trim(),date:new Date().toLocaleDateString("pt-BR")});
      writeStore("sc_suggestions",list);
      suggestionForm.reset();$("#suggestion-feedback").textContent="Sugestão salva neste navegador. O envio não é transmitido à academia nesta versão.";
    });
  }

  const chatForm=$("#chat-form");
  if(chatForm){
    const renderChat=()=>{
      const messages=readStore("sc_chat",[]);
      $("#chat-window").innerHTML=messages.length?messages.map(m=>`<div class="message"><small>${escapeHTML(m.name)} · ${escapeHTML(m.time)}</small>${escapeHTML(m.text)}</div>`).join(""):`<div class="empty">Ainda não há mensagens neste navegador. Seja respeitoso e não compartilhe dados pessoais.</div>`;
      $("#chat-window").scrollTop=$("#chat-window").scrollHeight;
    };
    chatForm.addEventListener("submit",e=>{
      e.preventDefault();
      const text=$("#chat-message").value.trim();if(!text)return;
      const user=readStore("sc_demo_user",null);
      const messages=readStore("sc_chat",[]);
      messages.push({name:user?.name||"Visitante",text,time:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})});
      writeStore("sc_chat",messages.slice(-100));chatForm.reset();renderChat();
    });
    $("#clear-chat").addEventListener("click",()=>{writeStore("sc_chat",[]);renderChat();});
    renderChat();
  }

  const bookingForm=$("#booking-form");
  if(bookingForm){
    const renderBookings=()=>{
      const items=readStore("sc_bookings",[]);
      $("#booking-list").innerHTML=items.length?items.map((x,i)=>`<div class="list-item"><div><strong>${escapeHTML(x.activity)}</strong><div class="muted">${escapeHTML(x.date)} às ${escapeHTML(x.time)} · ${escapeHTML(x.name)}</div></div><button class="danger" data-cancel="${i}">Cancelar</button></div>`).join(""):`<div class="empty">Nenhum agendamento neste navegador.</div>`;
      $$("[data-cancel]").forEach(b=>b.addEventListener("click",()=>{const a=readStore("sc_bookings",[]);a.splice(+b.dataset.cancel,1);writeStore("sc_bookings",a);renderBookings();}));
    };
    bookingForm.addEventListener("submit",e=>{
      e.preventDefault();
      const date=$("#booking-date").value;
      if(date < new Date().toLocaleDateString("en-CA")) { $("#booking-feedback").textContent="Escolha uma data futura.";return; }
      const a=readStore("sc_bookings",[]);
      a.push({name:$("#booking-name").value.trim(),activity:$("#booking-activity").value,date,time:$("#booking-time").value});
      writeStore("sc_bookings",a);bookingForm.reset();$("#booking-feedback").textContent="Agendamento salvo localmente, sem confirmação da academia.";renderBookings();
    });
    renderBookings();
  }

  const adminRoot=$("#admin-root");
  if(adminRoot){
    const renderAdmin=()=>{
      const suggestions=readStore("sc_suggestions",[]);
      const bookings=readStore("sc_bookings",[]);
      const chat=readStore("sc_chat",[]);
      $("#admin-stats").innerHTML=`<div class="stat"><span class="muted">Sugestões locais</span><strong>${suggestions.length}</strong></div><div class="stat"><span class="muted">Agendamentos locais</span><strong>${bookings.length}</strong></div><div class="stat"><span class="muted">Mensagens locais</span><strong>${chat.length}</strong></div>`;
      $("#admin-suggestions").innerHTML=suggestions.length?suggestions.map(s=>`<div class="list-item"><div><span class="badge">${escapeHTML(s.category)}</span><p style="margin:.4rem 0 0">${escapeHTML(s.text)}</p><small class="muted">${escapeHTML(s.date)}</small></div></div>`).join(""):`<div class="empty">Nenhuma sugestão local.</div>`;
      $("#admin-bookings").innerHTML=bookings.length?bookings.map(b=>`<div class="list-item"><div><strong>${escapeHTML(b.activity)}</strong><div class="muted">${escapeHTML(b.date)} · ${escapeHTML(b.time)} · ${escapeHTML(b.name)}</div></div></div>`).join(""):`<div class="empty">Nenhum agendamento local.</div>`;
    };
    $("#admin-refresh").addEventListener("click",renderAdmin);
    $("#admin-clear-suggestions").addEventListener("click",()=>{if(confirm("Apagar sugestões deste navegador?")){writeStore("sc_suggestions",[]);renderAdmin();}});
    renderAdmin();
  }
});
