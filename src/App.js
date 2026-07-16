import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:3000';

function App() {
  const [abaAtiva, setAbaAtiva] = useState('fornecedor');

  return (
    <div className="App">
      <header>
        <h2><i className="fa-solid fa-boxes-stacked" style={{ marginRight: '10px', color: '#2563eb' }}></i> Controle de Estoque</h2>
        <div className="nav-tabs">
          <button 
            className={abaAtiva === 'fornecedor' ? 'active' : ''} 
            onClick={() => setAbaAtiva('fornecedor')}
          >
            <i className="fa-solid fa-plus"></i> Novo Fornecedor
          </button>
          <button 
            className={abaAtiva === 'produto' ? 'active' : ''} 
            onClick={() => setAbaAtiva('produto')}
          >
            <i className="fa-solid fa-plus"></i> Novo Produto
          </button>
          <button 
            className={abaAtiva === 'gerenciar' ? 'active' : ''} 
            onClick={() => setAbaAtiva('gerenciar')}
          >
            <i className="fa-solid fa-sliders"></i> Pesquisa & Gerenciamento
          </button>
          <button 
            className={abaAtiva === 'associacao' ? 'active' : ''} 
            onClick={() => setAbaAtiva('associacao')}
          >
            <i className="fa-solid fa-link"></i> Associação de Itens
          </button>
        </div>
      </header>

      <main className="content-area">
        {abaAtiva === 'fornecedor' && <TelaFornecedor />}
        {abaAtiva === 'produto' && <TelaProduto />}
        {abaAtiva === 'gerenciar' && <TelaGerenciar />}
        {abaAtiva === 'associacao' && <TelaAssociacao />}
      </main>
    </div>
  );
}

// --- 1. TELA DE CADASTRO DE FORNECEDOR ---
function TelaFornecedor() {
  const [form, setForm] = useState({ nome: '', cnpj: '', endereco: '', telefone: '', email: '', contatoPrincipal: '' });
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const handleSalvar = async (e) => {
    e.preventDefault();
    setMensagem('');
    setErro('');
    try {
      const response = await axios.post(`${API_URL}/fornecedores`, form);
      setMensagem(response.data.mensagem);
      setForm({ nome: '', cnpj: '', endereco: '', telefone: '', email: '', contatoPrincipal: '' });
    } catch (err) {
      setErro(err.response?.data?.erro || 'Erro ao cadastrar.');
    }
  };

  return (
    <div className="card-fade">
      <div className="section-header">
        <h3><i className="fa-solid fa-truck-ramp-box"></i> Cadastro de Fornecedor</h3>
        <p className="subtitle">Adicione novos parceiros comerciais ao sistema</p>
      </div>
      
      {mensagem && <p className="msg-success"><i className="fa-solid fa-circle-check"></i> {mensagem}</p>}
      {erro && <p className="msg-error"><i className="fa-solid fa-circle-exclamation"></i> {erro}</p>}
      
      <form onSubmit={handleSalvar}>
        <div className="input-group">
          <label>Nome da Empresa <span className="required">*</span></label>
          <input placeholder="Ex: Logística Brasil Ltda" required value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} />
        </div>
        
        <div className="input-group">
          <label>CNPJ <span className="required">*</span></label>
          <input placeholder="00.000.000/0000-00" required value={form.cnpj} onChange={e => setForm({...form, cnpj: e.target.value})} />
        </div>

        <div className="input-group">
          <label>Endereço Completo <span className="required">*</span></label>
          <input placeholder="Rua, Número, Bairro, Cidade - UF" required value={form.endereco} onChange={e => setForm({...form, endereco: e.target.value})} />
        </div>

        <div className="input-grid">
          <div className="input-group">
            <label>Telefone <span className="required">*</span></label>
            <input placeholder="(00) 00000-0000" required value={form.telefone} onChange={e => setForm({...form, telefone: e.target.value})} />
          </div>
          <div className="input-group">
            <label>E-mail <span className="required">*</span></label>
            <input placeholder="comercial@empresa.com" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          </div>
        </div>

        <div className="input-group">
          <label>Contato Principal <span className="required">*</span></label>
          <input placeholder="Nome do responsável comercial" required value={form.contatoPrincipal} onChange={e => setForm({...form, contatoPrincipal: e.target.value})} />
        </div>

        <button type="submit" className="btn-primary">
          <i className="fa-solid fa-plus"></i> Cadastrar Fornecedor
        </button>
      </form>
    </div>
  );
}

// --- 2. TELA DE CADASTRO DE PRODUTO ---
function TelaProduto() {
  const [form, setForm] = useState({ nome: '', codigoBarras: '', descricao: '', quantidade: '', categoria: 'Eletrônicos' });
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const handleSalvar = async (e) => {
    e.preventDefault();
    setMensagem('');
    setErro('');
    try {
      const response = await axios.post(`${API_URL}/produtos`, form);
      setMensagem(response.data.mensagem);
      setForm({ nome: '', codigoBarras: '', descricao: '', quantidade: '', categoria: 'Eletrônicos' });
    } catch (err) {
      setErro(err.response?.data?.erro || 'Erro ao cadastrar.');
    }
  };

  return (
    <div className="card-fade">
      <div className="section-header">
        <h3><i className="fa-solid fa-box-open"></i> Cadastro de Produto</h3>
        <p className="subtitle">Insira novos itens ao inventário de estoque</p>
      </div>

      {mensagem && <p className="msg-success"><i className="fa-solid fa-circle-check"></i> {mensagem}</p>}
      {erro && <p className="msg-error"><i className="fa-solid fa-circle-exclamation"></i> {erro}</p>}

      <form onSubmit={handleSalvar}>
        <div className="input-group">
          <label>Nome do Produto <span className="required">*</span></label>
          <input placeholder="Ex: Teclado Mecânico RGB" required value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} />
        </div>

        <div className="input-group">
          <label>Código de Barras <span className="required">*</span></label>
          <input placeholder="Digite ou escaneie o código" required value={form.codigoBarras} onChange={e => setForm({...form, codigoBarras: e.target.value})} />
        </div>

        <div className="input-group">
          <label>Descrição Detalhada <span className="required">*</span></label>
          <textarea placeholder="Especificações técnicas, tamanho, cor..." required value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} />
        </div>

        <div className="input-grid">
          <div className="input-group">
            <label>Qtd. Inicial <span className="required">*</span></label>
            <input placeholder="0" type="number" value={form.quantidade} onChange={e => setForm({...form, quantidade: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Categoria <span className="required">*</span></label>
            <select value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})}>
              <option value="Eletrônicos">⚡ Eletrônicos</option>
              <option value="Alimentos">🍎 Alimentos</option>
              <option value="Vestuário">👕 Vestuário</option>
              <option value="Outro">📦 Outro</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn-primary">
          <i className="fa-solid fa-plus"></i> Cadastrar Produto
        </button>
      </form>
    </div>
  );
}

// --- 3. TELA DE PESQUISA, EDIÇÃO E EXCLUSÃO ---
function TelaGerenciar() {
  const [tipo, setTipo] = useState('produtos'); 
  const [busca, setBusca] = useState('');
  const [lista, setLista] = useState([]);
  const [editandoItem, setEditandoItem] = useState(null); 
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const carregarDados = async () => {
    try {
      const response = await axios.get(`${API_URL}/${tipo}`);
      setLista(response.data);
    } catch (err) {
      console.error("Erro ao carregar lista", err);
    }
  };

  useEffect(() => {
    carregarDados();
    setEditandoItem(null); 
  }, [tipo]);

  const deolararExclusao = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir permanentemente este item?")) {
      try {
        await axios.delete(`${API_URL}/${tipo}/${id}`);
        setMensagem("Item excluído com sucesso!");
        carregarDados();
      } catch (err) {
        setErro("Não foi possível excluir o item. Ele pode estar associado a outros registros.");
      }
    }
  };

  const handleSalvarEdicao = async (e) => {
    e.preventDefault();
    setMensagem('');
    setErro('');
    try {
      await axios.put(`${API_URL}/${tipo}/${editandoItem.id}`, editandoItem);
      setMensagem("Registro atualizado com sucesso!");
      setEditandoItem(null);
      carregarDados();
    } catch (err) {
      setErro(err.response?.data?.erro || "Erro ao salvar alterações.");
    }
  };

  const itensFiltrados = lista.filter(item => {
    const termo = busca.toLowerCase();
    return tipo === 'produtos'
      ? item.nome.toLowerCase().includes(termo) || item.codigoBarras.includes(termo)
      : item.nome.toLowerCase().includes(termo) || item.cnpj.includes(termo);
  });

  return (
    <div className="card-fade">
      <div className="section-header">
        <h3><i className="fa-solid fa-sliders"></i> Gerenciar Dados</h3>
        <p className="subtitle">Pesquise, atualize ou remova itens cadastrados no sistema</p>
      </div>

      {mensagem && <p className="msg-success"><i className="fa-solid fa-circle-check"></i> {mensagem}</p>}
      {erro && <p className="msg-error"><i className="fa-solid fa-circle-exclamation"></i> {erro}</p>}

      <div className="filter-bar">
        <div className="toggle-buttons">
          <button className={tipo === 'produtos' ? 'active-toggle' : ''} onClick={() => setTipo('produtos')}>
            <i className="fa-solid fa-box"></i> Produtos ({tipo === 'produtos' ? lista.length : ''})
          </button>
          <button className={tipo === 'fornecedores' ? 'active-toggle' : ''} onClick={() => setTipo('fornecedores')}>
            <i className="fa-solid fa-truck"></i> Fornecedores ({tipo === 'fornecedores' ? lista.length : ''})
          </button>
        </div>

        <div className="search-input-wrapper">
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
          <input 
            type="text" 
            placeholder={tipo === 'produtos' ? "Buscar por nome ou código..." : "Buscar por nome ou CNPJ..."} 
            value={busca}
            onChange={e => setBusca(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {editandoItem && (
        <div className="edit-form-container">
          <div className="edit-form-header">
            <h4><i className="fa-solid fa-pen-to-square"></i> Editando {tipo === 'produtos' ? 'Produto' : 'Fornecedor'}</h4>
            <button className="btn-close" onClick={() => setEditandoItem(null)}><i className="fa-solid fa-xmark"></i></button>
          </div>
          <form onSubmit={handleSalvarEdicao}>
            {tipo === 'produtos' ? (
              <>
                <div className="input-group">
                  <label>Nome do Produto</label>
                  <input required value={editandoItem.nome} onChange={e => setEditandoItem({...editandoItem, nome: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Código de Barras</label>
                  <input required value={editandoItem.codigoBarras} onChange={e => setEditandoItem({...editandoItem, codigoBarras: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Descrição</label>
                  <textarea required value={editandoItem.descricao} onChange={e => setEditandoItem({...editandoItem, descricao: e.target.value})} />
                </div>
                <div className="input-grid">
                  <div className="input-group">
                    <label>Quantidade</label>
                    <input type="number" required value={editandoItem.quantidade} onChange={e => setEditandoItem({...editandoItem, quantidade: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Categoria</label>
                    <select value={editandoItem.categoria} onChange={e => setEditandoItem({...editandoItem, categoria: e.target.value})}>
                      <option value="Eletrônicos">⚡ Eletrônicos</option>
                      <option value="Alimentos">🍎 Alimentos</option>
                      <option value="Vestuário">👕 Vestuário</option>
                      <option value="Outro">📦 Outro</option>
                    </select>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="input-group">
                  <label>Nome da Empresa</label>
                  <input required value={editandoItem.nome} onChange={e => setEditandoItem({...editandoItem, nome: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>CNPJ</label>
                  <input required value={editandoItem.cnpj} onChange={e => setEditandoItem({...editandoItem, cnpj: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Endereço</label>
                  <input required value={editandoItem.endereco} onChange={e => setEditandoItem({...editandoItem, endereco: e.target.value})} />
                </div>
                <div className="input-grid">
                  <div className="input-group">
                    <label>Telefone</label>
                    <input required value={editandoItem.telefone} onChange={e => setEditandoItem({...editandoItem, telefone: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>E-mail</label>
                    <input type="email" required value={editandoItem.email} onChange={e => setEditandoItem({...editandoItem, email: e.target.value})} />
                  </div>
                </div>
                <div className="input-group">
                  <label>Contato Principal</label>
                  <input required value={editandoItem.contatoPrincipal} onChange={e => setEditandoItem({...editandoItem, contatoPrincipal: e.target.value})} />
                </div>
              </>
            )}
            <div className="edit-actions">
              <button type="button" className="btn-secondary" onClick={() => setEditandoItem(null)}>Cancelar</button>
              <button type="submit" className="btn-primary"><i className="fa-solid fa-floppy-disk"></i> Salvar Alterações</button>
            </div>
          </form>
        </div>
      )}

      <div className="cards-grid">
        {itensFiltrados.length === 0 ? (
          <p className="no-data">Nenhum registro correspondente encontrado.</p>
        ) : (
          itensFiltrados.map(item => (
            <div className="item-card" key={item.id}>
              <div className="item-card-body">
                <h4>{item.nome}</h4>
                {tipo === 'produtos' ? (
                  <>
                    <p className="card-detail"><strong>Categoria:</strong> {item.categoria}</p>
                    <p className="card-detail"><strong>Cód. Barras:</strong> <code className="barcode-badge">{item.codigoBarras}</code></p>
                    <div className="card-footer-info">
                      <span className="qty-badge">Estoque: {item.quantidade || 0}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="card-detail"><strong>CNPJ:</strong> {item.cnpj}</p>
                    <p className="card-detail"><strong>Contato:</strong> {item.contatoPrincipal}</p>
                    <p className="card-detail"><strong>E-mail:</strong> {item.email}</p>
                  </>
                )}
              </div>
              <div className="item-card-actions">
                <button onClick={() => setEditandoItem(item)} className="btn-edit">
                  <i className="fa-solid fa-pen"></i> Editar
                </button>
                <button onClick={() => deolararExclusao(item.id)} className="btn-delete">
                  <i className="fa-solid fa-trash"></i> Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// --- 4. TELA DE ASSOCIAÇÃO - DESIGN REDESENHADO (LIMPO, ESPAÇOSO E UNIFICADO) ---
function TelaAssociacao() {
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState('');
  const [fornecedorSelecionado, setFornecedorSelecionado] = useState('');
  const [todosVinculos, setTodosVinculos] = useState([]);
  const [buscaVinculo, setBuscaVinculo] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const carregarDadosIniciais = async () => {
    try {
      const resProdutos = await axios.get(`${API_URL}/produtos`);
      const resFornecedores = await axios.get(`${API_URL}/fornecedores`);
      setProdutos(resProdutos.data);
      setFornecedores(resFornecedores.data);
    } catch (err) {
      console.error(err);
    }
  };

  const carregarTodosOsVinculos = async () => {
    try {
      const resProdutos = await axios.get(`${API_URL}/produtos`);
      let vinculosMapeados = [];
      resProdutos.data.forEach(prod => {
        if (prod.Fornecedors && prod.Fornecedors.length > 0) {
          prod.Fornecedors.forEach(forn => {
            vinculosMapeados.push({
              idUnico: `${prod.id}-${forn.id}`,
              produtoId: prod.id,
              produtoNome: prod.nome,
              produtoCodigo: prod.codigoBarras,
              fornecedorId: forn.id,
              fornecedorNome: forn.nome,
              fornecedorCnpj: forn.cnpj
            });
          });
        }
      });
      setTodosVinculos(vinculosMapeados);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregarDadosIniciais();
    carregarTodosOsVinculos();
  }, []);

  const handleAssociar = async (e) => {
    e.preventDefault();
    setMensagem('');
    setErro('');
    if (!produtoSelecionado || !fornecedorSelecionado) {
      setErro('Selecione um produto e um fornecedor.');
      return;
    }
    try {
      const response = await axios.post(`${API_URL}/associar`, {
        produtoId: produtoSelecionado,
        fornecedorId: fornecedorSelecionado
      });
      setMensagem(response.data.mensagem);
      setProdutoSelecionado('');
      setFornecedorSelecionado('');
      carregarTodosOsVinculos();
    } catch (err) {
      setErro(err.response?.data?.erro || 'Erro ao associar.');
    }
  };

  const handleDesassociar = async (produtoId, fornecedorId) => {
    if (window.confirm("Deseja realmente remover o vínculo comercial entre este produto e fornecedor?")) {
      setMensagem('');
      setErro('');
      try {
        const response = await axios.post(`${API_URL}/desassociar`, { produtoId, fornecedorId });
        setMensagem(response.data.mensagem);
        carregarTodosOsVinculos();
      } catch (err) {
        setErro(err.response?.data?.erro || 'Erro ao desassociar.');
      }
    }
  };

  const vinculosFiltrados = todosVinculos.filter(v => {
    const termo = buscaVinculo.toLowerCase();
    return (
      v.produtoNome.toLowerCase().includes(termo) ||
      v.fornecedorNome.toLowerCase().includes(termo) ||
      v.produtoCodigo.includes(termo)
    );
  });

  return (
    <div className="card-fade">
      {/* 1. Header da Seção */}
      <div className="section-header">
        <h3><i className="fa-solid fa-link"></i> Associação de Itens</h3>
        <p className="subtitle">Vincule ou remova conexões comerciais entre seus Produtos e Fornecedores</p>
      </div>

      {mensagem && <p className="msg-success"><i className="fa-solid fa-circle-check"></i> {mensagem}</p>}
      {erro && <p className="msg-error"><i className="fa-solid fa-circle-exclamation"></i> {erro}</p>}

      {/* 2. Formulário Principal (Completamente Limpo e de Largura Total) */}
      <div className="clean-section-box">
        <h4 className="box-title"><i className="fa-solid fa-circle-plus"></i> Novo Vínculo Comercial</h4>
        <form onSubmit={handleAssociar} className="input-grid">
          <div className="input-group">
            <label>Produto de Origem <span className="required">*</span></label>
            <select value={produtoSelecionado} onChange={e => setProdutoSelecionado(e.target.value)} required>
              <option value="">-- Selecione o Produto --</option>
              {produtos.map(p => <option key={p.id} value={p.id}>{p.nome} (Cód: {p.codigoBarras})</option>)}
            </select>
          </div>

          <div className="input-group">
            <label>Fornecedor Responsável <span className="required">*</span></label>
            <select value={fornecedorSelecionado} onChange={e => setFornecedorSelecionado(e.target.value)} required>
              <option value="">-- Selecione o Fornecedor --</option>
              {fornecedores.map(f => <option key={f.id} value={f.id}>{f.nome} (CNPJ: {f.cnpj})</option>)}
            </select>
          </div>

          <button type="submit" className="btn-primary" style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
            <i className="fa-solid fa-link"></i> Realizar Associação
          </button>
        </form>
      </div>

      {/* Divider Espaçoso */}
      <hr className="elegant-divider" />

      {/* 3. Seção de Listagem e Gerenciamento */}
      <div className="filter-bar">
        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>
          <i className="fa-solid fa-list-check" style={{ marginRight: '8px' }}></i> Vínculos Registrados ({todosVinculos.length})
        </h3>
        
        <div className="search-input-wrapper">
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
          <input 
            type="text" 
            placeholder="Filtrar por nome ou código..." 
            value={buscaVinculo}
            onChange={e => setBuscaVinculo(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Grid de Cards Unificados de Associação */}
      <div className="cards-grid">
        {vinculosFiltrados.length === 0 ? (
          <p className="no-data">Nenhum vínculo comercial encontrado.</p>
        ) : (
          vinculosFiltrados.map(v => (
            <div className="item-card" key={v.idUnico}>
              <div className="item-card-body">
                <span className="card-relation-tag"><i className="fa-solid fa-circle-nodes"></i> Vínculo Comercial</span>
                
                <div style={{ marginTop: '12px' }}>
                  <p className="card-detail"><strong>Produto:</strong></p>
                  <h4 style={{ margin: '2px 0 8px 0', fontSize: '14px', color: '#1e40af' }}>
                    <i className="fa-solid fa-box"></i> {v.produtoNome}
                  </h4>
                  <code className="barcode-badge" style={{ fontSize: '10px' }}>{v.produtoCodigo}</code>
                </div>

                <div style={{ marginTop: '16px', borderTop: '1px dashed #f1f5f9', paddingTop: '12px' }}>
                  <p className="card-detail"><strong>Fornecedor:</strong></p>
                  <h4 style={{ margin: '2px 0 4px 0', fontSize: '14px', color: '#166534' }}>
                    <i className="fa-solid fa-truck"></i> {v.fornecedorNome}
                  </h4>
                  <span className="badge-cnpj" style={{ fontSize: '11px' }}>CNPJ: {v.fornecedorCnpj}</span>
                </div>
              </div>

              <div className="item-card-actions" style={{ marginTop: '20px' }}>
                <button onClick={() => handleDesassociar(v.produtoId, v.fornecedorId)} className="btn-delete" style={{ width: '100%' }}>
                  <i className="fa-solid fa-link-slash"></i> Remover Vínculo
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default App;