const dm = document.querySelector('#darkmodelabel input');
dm.addEventListener('change', () => {document.body.classList.toggle('dkm')});
document.addEventListener("DOMContentLoaded", () => {
  const titulo = document.querySelector(".tit");
  if (!titulo) return;


 


 

  chars.forEach((ch, i) => {
    const span = document.createElement("span");

    if (ch === " ") {
      span.innerHTML = "&nbsp;";
      span.style.display = "inline-block";
      span.style.width = "0.35em";
      titulo.appendChild(span);
      return;
    }



    

    span.className = "letter";
    span.textContent = ch;
    span.style.display = "inline-block";


    span.style.opacity = "0";
    span.style.transform = "translateY(20px)";


    span.style.animationName = "subir";
    span.style.animationDuration = `${entranceDuration}ms`;
    span.style.animationTimingFunction = "cubic-bezier(.2,.8,.2,1)";
    span.style.animationFillMode = "forwards";
    span.style.animationDelay = `${i * entranceStagger}ms`;


    titulo.appendChild(span);
  });


  const totalEntranceTime = entranceDuration + (chars.length - 1) * entranceStagger;
  setTimeout(() => {
    const spans = titulo.querySelectorAll("span.letter");
    spans.forEach((sp, i) => {


      sp.style.opacity = "1";


      sp.style.animationName = "flutuar";
      sp.style.animationDuration = `${floatDuration}ms`;
      sp.style.animationIterationCount = "infinite";
      sp.style.animationTimingFunction = "ease-in-out";
      sp.style.animationDelay = `${-(i * floatStagger)}ms`;
     
      sp.style.animationFillMode = "none";
    });
  }, totalEntranceTime + 50);
});

const estilo = document.createElement('style');
estilo.textContent = `
  .ripple {
    position: fixed;
    width: 10px;
    height: 10px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    transform: scale(0);
    pointer-events: none;
    animation: ripple 400ms ease-out forwards;
  }
  @keyframes ripple {
    to {
      transform: scale(8);
      opacity: 0;
    }
  }
`;
document.head.appendChild(estilo);

document.addEventListener('click', (e) => {
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  ripple.style.left = e.clientX + 'px';
  ripple.style.top = e.clientY + 'px';
  document.body.appendChild(ripple);

  ripple.addEventListener('animationend', () => ripple.remove());
});










let btn = document.getElementById("divprojetos")
let dialog = document.getElementById("dialog")
let clos = document.getElementById("clos")

btn.addEventListener('click',()=>{
dialog.style.display = "flex"
})

clos.addEventListener('click',()=>{

})











const tel = document.getElementById("telefone");
if (tel) {
  tel.addEventListener("input", (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length > 10) {
      valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
    } else {
      valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    }
    e.target.value = valor;
  });
}


const email = document.getElementById("email");
if (email) {
  email.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9@._-]/g, "");
  });
}


const form = document.getElementById("formContato");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! (simulação)");
    form.reset();
  });
}

const footerLinks = document.querySelectorAll('#footer a');
footerLinks.forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.transition = 'transform 0.3s, color 0.3s';
  });
  link.addEventListener('mouseleave', () => {
    link.style.transition = 'transform 0.3s, color 0.3s';
  });
});

let botao = document.getElementById("btn_enviar")
botao.addEventListener('c')







