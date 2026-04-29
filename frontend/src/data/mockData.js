export const students = [
  { id:1, name:'Leila Mansouri',  class:'3ème A', status:'présent', avg:16.2, color:'#f0c040', enrolled:'12 Sep 2023' },
  { id:2, name:'Youssef Benali',  class:'5ème B', status:'absent',  avg:13.8, color:'#4f8ef7', enrolled:'05 Sep 2023' },
  { id:3, name:'Nadia Chakir',    class:'6ème A', status:'présent', avg:18.5, color:'#6ee7b7', enrolled:'10 Sep 2023' },
  { id:4, name:'Omar Tazi',       class:'4ème C', status:'retard',  avg:14.0, color:'#f87171', enrolled:'08 Sep 2023' },
  { id:5, name:'Salma Idrissi',   class:'3ème B', status:'présent', avg:17.3, color:'#a78bfa', enrolled:'12 Sep 2023' },
  { id:6, name:'Hamid Zaki',      class:'2ème A', status:'présent', avg:15.1, color:'#fb923c', enrolled:'06 Sep 2023' },
  { id:7, name:'Fatima Berrada',  class:'1ère B', status:'absent',  avg:12.9, color:'#e879f9', enrolled:'09 Sep 2023' },
  { id:8, name:'Karim Lamrani',   class:'6ème B', status:'présent', avg:16.8, color:'#34d399', enrolled:'11 Sep 2023' },
]

export const teachers = [
  { id:1, name:'M. Rachidi',    subject:'Mathématiques', hours:28, classes:4, email:'rachidi@ecole.ma', phone:'+212 6 12 34 56 78' },
  { id:2, name:'Mme. Alaoui',   subject:'Français',      hours:24, classes:5, email:'alaoui@ecole.ma',  phone:'+212 6 23 45 67 89' },
  { id:3, name:'M. Benkirane',  subject:'Sciences',      hours:20, classes:3, email:'benkirane@ecole.ma', phone:'+212 6 34 56 78 90' },
  { id:4, name:'Mme. Fassi',    subject:'Histoire-Géo',  hours:18, classes:4, email:'fassi@ecole.ma',   phone:'+212 6 45 67 89 01' },
  { id:5, name:'M. Ghali',      subject:'Anglais',       hours:22, classes:4, email:'ghali@ecole.ma',   phone:'+212 6 56 78 90 12' },
  { id:6, name:'Mme. Tahiri',   subject:'Arts Plastiques',hours:12,classes:6, email:'tahiri@ecole.ma',  phone:'+212 6 67 89 01 23' },
]

export const classes = [
  { id:1, name:'1ère A', level:'Primaire', teacher:'Mme. Alaoui',  students:28, capacity:30 },
  { id:2, name:'2ème A', level:'Primaire', teacher:'M. Rachidi',   students:25, capacity:30 },
  { id:3, name:'3ème A', level:'Primaire', teacher:'M. Benkirane', students:30, capacity:30 },
  { id:4, name:'3ème B', level:'Primaire', teacher:'Mme. Fassi',   students:26, capacity:30 },
  { id:5, name:'4ème C', level:'Collège',  teacher:'M. Ghali',     students:22, capacity:28 },
  { id:6, name:'5ème B', level:'Collège',  teacher:'Mme. Tahiri',  students:27, capacity:28 },
]

export const activities = [
  { text:'Leila Mansouri inscrite en 3ème A',          time:'il y a 2 min',  color:'#6ee7b7' },
  { text:'Paiement reçu — Youssef Benali (1 800 DH)',  time:'il y a 15 min', color:'#f0c040' },
  { text:'Note saisie — Mathématiques 5ème B',          time:'il y a 32 min', color:'#4f8ef7' },
  { text:'Bus B3 en retard — Notification envoyée',     time:'il y a 1h',     color:'#f87171' },
  { text:'Bulletin généré — 4ème C',                   time:'il y a 2h',     color:'#a78bfa' },
  { text:'Nouveau parent enregistré — Famille Tazi',    time:'il y a 3h',     color:'#fb923c' },
]

export const payments = [
  { student:'Nadia Chakir',   amount:'2 400 DH', date:'19 Fév 2025', status:'payé',      class:'6ème A' },
  { student:'Omar Tazi',      amount:'2 400 DH', date:'18 Fév 2025', status:'en retard', class:'4ème C' },
  { student:'Salma Idrissi',  amount:'1 800 DH', date:'15 Fév 2025', status:'payé',      class:'3ème B' },
  { student:'Karim Lamrani',  amount:'2 400 DH', date:'10 Fév 2025', status:'partiel',   class:'6ème B' },
  { student:'Hamid Zaki',     amount:'2 400 DH', date:'28 Jan 2025', status:'payé',      class:'2ème A' },
  { student:'Fatima Berrada', amount:'2 400 DH', date:'05 Fév 2025', status:'en retard', class:'1ère B' },
]

export const buses = [
  { id:'B1', route:'Route Nord', students:32, status:'en route', eta:'8 min',  driver:'Khalid M.' },
  { id:'B2', route:'Route Sud',  students:28, status:'retard',   eta:'22 min', driver:'Hassan A.' },
  { id:'B3', route:'Route Est',  students:24, status:'arrivé',   eta:'—',      driver:'Yassine K.' },
]

export const barData = [
  { label:'Sep', val:62 }, { label:'Oct', val:78 }, { label:'Nov', val:71 },
  { label:'Déc', val:55 }, { label:'Jan', val:83 }, { label:'Fév', val:91 },
]

export const subjectGrades = [
  { subject:'Mathématiques', avg:15.5, teacher:'M. Rachidi' },
  { subject:'Français',      avg:12.8, teacher:'Mme. Alaoui' },
  { subject:'Sciences',      avg:17.2, teacher:'M. Benkirane' },
  { subject:'Histoire-Géo',  avg:14.0, teacher:'Mme. Fassi' },
  { subject:'Anglais',       avg:16.5, teacher:'M. Ghali' },
]

export const modules = [
  { emoji:'🎓', name:'Élèves',      desc:'Inscriptions & dossiers',   route:'/students' },
  { emoji:'👩‍🏫', name:'Enseignants', desc:'Fiches & affectations',     route:'/teachers' },
  { emoji:'📚', name:'Classes',      desc:'Niveaux & emplois du temps', route:'/classes' },
  { emoji:'📊', name:'Pédagogie',    desc:'Notes & bulletins',          route:'/grades' },
  { emoji:'💰', name:'Finance',      desc:'Frais & paiements',          route:'/finance' },
  { emoji:'🚌', name:'Transport',    desc:'Bus & itinéraires GPS',      route:'/transport' },
]
