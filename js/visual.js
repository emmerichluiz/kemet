// Aparência de cada personagem.
export const VISUAL = {
  guerreiro: { sexo: 'h', cabeca: 'a', pele: '#86614b', metal: '#b98a4a', roupas: ['saiaG', 'abas', 'cintos', 'arnes', 'bracad', 'botas', 'manto', 'capuz', 'sandalia'], arma: 'sabre' },
  arqueira: { sexo: 'm', cabeca: 'a', pele: '#97715a', metal: '#b98a4a', linho: '#cbb48e', roupas: ['busto', 'saiaG', 'abas', 'cintos', 'arnes', 'bracad', 'botas', 'manto', 'capuz', 'sandalia'], corManto: '#c8d0c4', arma: 'arco' },
  sacerdotisa: { sexo: 'm', cabeca: 'b', pele: '#ab8268', linho: '#e2d4b6', roupas: ['longa', 'barra', 'busto', 'abas', 'cintos', 'bracad', 'colar', 'perucaL', 'tiara', 'sandalia'], corFaixa: '#9fb6d8', arma: 'cajado' },
  anciao: { sexo: 'h', cabeca: 'c', pele: '#8e6d59', linho: '#dccfb4', roupas: ['longa', 'colar', 'capa', 'sandalia'], corCapa: '#8c6a45' },
  mercador: { sexo: 'h', cabeca: 'e', pele: '#a9856c', linho: '#b8863f', roupas: ['longa', 'cinto', 'colar', 'lenco', 'sandalia', 'braceletes'], corLenco: '#1d6f66' },
  sacerdote: { sexo: 'h', cabeca: 'a', pele: '#916e58', linho: '#f4eee0', roupas: ['longa', 'barra', 'colar', 'cinto', 'braceletes', 'nemes', 'sandalia'], corNemes: '#e9e0cc' },
  oleira: { sexo: 'm', cabeca: 'c', pele: '#8e6c57', linho: '#b8693c', roupas: ['longa', 'busto', 'peruca'] },
  pescador: { sexo: 'h', cabeca: 'd', pele: '#725442', linho: '#cdbf9d', roupas: ['saiote', 'lenco'], corLenco: '#d8ccb0' },
  aldea: { sexo: 'm', cabeca: 'a', pele: '#82624f', linho: '#e4d8bd', roupas: ['longa', 'busto', 'perucaL'] },
  aldeao: { sexo: 'h', cabeca: 'b', pele: '#7d5d49', linho: '#dccdb0', roupas: ['saiote'] },
  bandido: { sexo: 'h', cabeca: 'd', pele: '#7f5f4c', linho: '#4a3728', roupas: ['saiote', 'couraca', 'lenco', 'mascara', 'sandalia'], corLenco: '#54241c', corCouraca: '#7a5a3e', arma: 'khopesh' },
  chefe: { sexo: 'h', cabeca: 'e', pele: '#705342', linho: '#3a1f1c', roupas: ['saiote', 'couraca', 'cinto', 'capa', 'lenco', 'mascara', 'braceletes', 'sandalia'], corLenco: '#1c1512', corCapa: '#5c1613', arma: 'machado', escala: 1.14 },
  mumia: { sexo: 'h', cabeca: 'a', faixas: '#cdb98f', roupas: [] },
  guardiao: { sexo: 'h', cabeca: 'a', chacal: 1, pele: '#2d2521', linho: '#e4d6b4', roupas: ['saiote', 'barra', 'avental', 'cinto', 'colar', 'braceletes'], arma: 'machado', escala: 1.28 },
  farao: { sexo: 'h', cabeca: 'a', faixas: '#b79a68', linho: '#d9a441', roupas: ['saiote', 'barra', 'avental', 'cinto', 'colar', 'braceletes', 'coroa', 'capa'], corCapa: '#5c1613', arma: 'khopesh', escala: 1.75 } };
// moradores que andam pela cidade
export const CIDADAOS = [
  { sexo: 'h', cabeca: 'd', pele: '#7c5b47', roupas: ['saiaG', 'lenco', 'manto', 'sandalia'], corLenco: '#b89f78', corManto: '#d8c4a0' }, { sexo: 'h', cabeca: 'e', pele: '#8d6850', linho: '#b59468', roupas: ['longa', 'cintos', 'lenco', 'sandalia'], corLenco: '#7a2f22' }, { sexo: 'h', cabeca: 'c', pele: '#76553f', roupas: ['saiaG', 'manto', 'capuz', 'cintos', 'sandalia'], corManto: '#b8a890' }, { sexo: 'h', cabeca: 'b', pele: '#6d4f3c', roupas: ['saiaG', 'cintos', 'bracad'], corSaia: '#c8b8a0' }, { sexo: 'h', cabeca: 'd', pele: '#7f5e49', roupas: ['saiaG', 'arnes', 'lenco', 'botas'], corLenco: '#4a3a30' },
  { sexo: 'm', cabeca: 'c', pele: '#83624e', linho: '#a87a50', roupas: ['longa', 'busto', 'manto', 'peruca', 'sandalia'], corManto: '#d0b090' }, { sexo: 'm', cabeca: 'a', pele: '#7a5a46', linho: '#cdb893', roupas: ['longa', 'busto', 'capuz', 'manto', 'sandalia'], corManto: '#c49a86' }, { sexo: 'm', cabeca: 'b', pele: '#8b6852', linho: '#8a4a34', roupas: ['longa', 'busto', 'cintos', 'perucaL'] } ];
