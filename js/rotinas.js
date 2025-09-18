clientes=[]
function salvar(){
    nome=document.getElementById("nome").value 
    email=document.getElementById("email").value
    telefone=document.getElementById("telefone").value
    cli={id:clientes.length+1,nome:nome,email:email,telefone:telefone}
    clientes.push(cli)
    document.getElementById("nome").value =""
    document.getElementById("email").value=""
    document.getElementById("telefone").value=""    
}