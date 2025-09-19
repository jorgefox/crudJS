clientes=[]
function salvar(){
    nome=document.getElementById("nome").value.toLowerCase() 
    email=document.getElementById("email").value.toLowerCase()
    telefone=document.getElementById("telefone").value
    cli={id:clientes.length+1,nome:nome,email:email,telefone:telefone}
    clientes.push(cli)
    document.getElementById("nome").value =""
    document.getElementById("email").value=""
    document.getElementById("telefone").value=""  
    listarDados()  
}
function listarDados(){
    for(i=0;i<clientes.length;i++){
        
    }
}
function pesquisar(){
    nome=document.getElementById("pnome").value.toLowerCase()
    const usuarioEncontrado = clientes.find(cliente => cliente.nome==nome)
    if(usuarioEncontrado){
        document.getElementById("nome").value = usuarioEncontrado.nome.toUpperCase()
        document.getElementById("email").value = usuarioEncontrado.email.toUpperCase()
        document.getElementById("telefone").value = usuarioEncontrado.telefone
    }else{
        alert("Usuário não encontrado")
    }
}