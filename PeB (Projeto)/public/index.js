class Serie{
    constructor(
        Nome_da_serie,Autores_da_serie,
        Data_de_lancamento_da_serie,plataforma
    ){
         this.nome=Nome_da_serie
         this.autores=Autores_da_serie
         this.data=Data_de_lancamento_da_serie
         this.plataforma=plataforma
    }

    comentario_da_serie(comentario){
        this.comentario = comentario
    }
    
    nota_da_serie(nota){
        this.nota = nota
    }

    lancameto_em(ano_atual){
    let ano_de_nascimento= ano_atual - this.data
    return ano_de_nascimento
  }

  ep_favorito(ep){
    this.ep=ep
  }
}

function adicionarItem(item){
    return `` 
    + `<div style="border: 2px gold solid; padding: 10px 30px; border-radius: 20px; margin: 10px 0;">`
    + `<p>Nome da serie: ${item.nome}</p>`
    + `<p>Autores da serie: ${item.autores}</p> `
    + `<p>Data de lançamento da serie: ${item.data}</p> `
     + `<p>Onde assistir a serie: ${item.plataforma}</p> `
    + `</div>`
}

const ENDERECO_BASE = "/api/biblioteca"
const biblioteca=document.getElementById("main")
const bibliotecaItem=[]
const formulario=document.getElementById("formulario")

function limparFormulario(){formulario.reset()}

async function adicionarItem(dadosItem) {
  try {
    const resposta = await fetch(ENDERECO_BASE, {
      method: "POST",
      headers: {
        "Content-Type" : "application/json",
      },
      body: JSON.stringify(dadosItem)
    })
  } catch(erro) {
    console.log("Falha em adicionar item : "+erro.message)
  } finally {
    // console.log(resposta.message)
    limparFormulario()
    carregarItens()
  }
}

async function enviarFormulario() {

    const dadosFormulario = new FormData(formulario)
    
    const dadosItem={
        nome : dadosFormulario.get("nomeserie"),
        autores : dadosFormulario.get("nomeautores"),
        data : dadosFormulario.get("lancamentoserie"),
        plataforma : dadosFormulario.get("streamingserie")
    }

    try {
        await adicionarItem(dadosItem)
    }catch(erro){
        console.log("Falha em adicionar item : "+erro.message)
    }

}

async function carregarItens() {
    mostrarCarregamento()
    // esconderErro()
    try{
        const resposta = await fetch(ENDERECO_BASE)
        if(!resposta.ok){ 
            throw new Error("Falha em receber os itens da biblioteca")
        }
        const resultado = await resposta.json()
        mostrarBiblioteca(resultado.data || [])
    }catch(erro) {
    console.log("Falha em carregar itens da biblioteca: "+erro.message)
    }
}

function mostrarCarregamento() {
    // document.getElementById("carregamento").style.display = "block"
    biblioteca.style.display = "none"
}

function esconderCarregamento() {
    // document.getElementById("carregamento").style.display = "none"
    biblioteca.style.display = "grid"
}

function mostrarItem(item){
    const serie = new Serie(
        item.nome,
        item.autores,
        item.data,
        item.plataforma
    )
    return`
      <div 
      style="
        border: 2px gold solid; 
        padding: 10px 30px; 
        margin: 10px 0; 
        border-radius: 20px;
      "
    >
    <p>Nome: ${serie.nome}</p>
    <p>Autores: ${serie.autores}</p>
    <p>Data de lançamento: ${serie.data}</p>
    <p>Plataforma para assitir: ${serie.plataforma}</p>

      <div style="display: flex; flex-direction: row;">
        <button 
          id="deletar-${item.id}"
          onclick="removerItem(${item.id})"
          class="apagar"
        >Apagar</button>
      </div>
    </div>
    `
}

async function removerItem(id) {
    let confirmacao = confirm("Deseja mesmo remover este item?")
    if (!confirmacao) { return }
  
    try {
      const resposta = await fetch(`${ENDERECO_BASE}/${id}`, {
        method: "DELETE",
      })
  
      if (!resposta.ok) { throw new Error("Falha em remover item da biblioteca")}
  
      carregarItens()
    } catch (erro) {
      mostrarErro("Falha em remover item: " + erro.message)
    }
  }
  

function mostrarBiblioteca(itens) {
    esconderCarregamento()
    let listaDeItens = ""
 
    itens.forEach((item) => {
      listaDeItens += mostrarItem(item)
    })
    
    biblioteca.innerHTML = listaDeItens
}
//  SEÇÃO: # 5. COMPORTAMENTO INICIAL DO SITE #####################################

/**
  * A função `inicializar` abaixo realiza algumas configurações finais em alguns
  * elementos HTML da página, que só podem ser feitos após o JavaScript deste
  * arquivo ser carregado.
  */
function inicializar() {
  /** Aqui adicionamos em todos os eventos de `submit` (envio de formulário)
    * a execução das funções abaixo */
  formulario.addEventListener("submit", (evento) => {
    /** `preventDefault()` é um método existente em `eventos` HTML. Ele impede
      * que o evento execute seu comportamento padrão: no caso de um evento de
      * envio de formulário, `preventDefault()` impede que a página seja
      * recarregada */
    evento.preventDefault()
    /** Chamamos a função `enviarFormulário` quando o formulário é enviado. */
    enviarFormulario()
  })

  /** Adicionamos ao botão de recarregar a lista de itens a execução da função
    * `carregarItens`, para que ela possa executar seu objetivo */
  // document.getElementById("input-recarregar").addEventListener("click", () => {
  //   carregarItens()
  // })

  /** Adicionamos ao botão de limpar o formulário a execução da função
    * `limparFormulario`, para que ela possa executar seu objetivo */
  // document.getElementById("input-cancelar").addEventListener("click", () => {
  //   limparFormulario()
  // })

  /** Aqui mandamos carregar a lista de itens quando o site inicializar */
  carregarItens()
}

/** Por fim, chamamos a função `inicializar` acima, para que ela execute seu 
  * código */
inicializar()