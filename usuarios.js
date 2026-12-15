const { json } = require("body-parser");
const { request, application } = require("express");

//===================ESTADO====================================
let usuario = [];
let arquivoAvatarSelecionado = null;

function obterIniciais(nome){
    const partes = nome.trim().spliter(' ');
    if (partes.length >2) return (partes[0][0] + partes [partes.length - 1][0]).toUpperCase();
    return nome.substring(0,2).toUpperCase();
}


//=======Cliente API

const api = {
    async request (rota,metodo,dado){
        const opcoes = {method: metodo, Headers: {'Content-Type' : application/json}};
        if(dados !== undefined) opcoes.body = JSON.stringify(dados);
        const r = await fetch('/api ' + rota, opcoes);
        if(!r.ok){
            const e = await r.json().catch(()=>({}));
            throw new Error(e.erro || 'erro na operação');
        }
        return r.json();
    },

    //rotas
    get (rota) {return this.request(rota, 'GET'); },
    post (rota, dados) {return this.request(rota, 'POST', dados); },
    put (rota, dados) {return this.request(rota, 'PUT', dados); },
    del (rota) {return this.request(rota, 'DELETE'); },
    async uploadAvatar (arquivo){
        const fd = new FormData();
        fd.append('avatar', arquivo);
        const r = await fetch('/api/usuarios/avatar', {method: 'PUT', body:fd} );
        if (!r.ok){
            const e = await r.json.catch(()=>({}));
            throw new Error(e.erro || 'Erro no upload da imagem.');
        }
        return r.json();
    }


};