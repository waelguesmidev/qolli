export const dashFr = {
  role: { client: 'client', professional: 'professionnel', admin: 'administrateur' },
  login: {
    title: 'Connexion',
    demo: 'Mode démo : pas de mot de passe, aucune donnée réelle.',
    email: 'E-mail',
    submit: 'Se connecter',
  },
  err: {
    notfound: 'Aucun compte avec cet e-mail.',
    disabled: 'Ce compte est désactivé.',
    wrongRole: 'Ce compte est de type « {{role}} », pas « {{chosen}} ».',
  },
  hello: { client: 'Bonjour', professional: 'Bon travail', admin: 'Bienvenue' },
  space: 'Espace {{role}} · données de démonstration',
  logout: 'Se déconnecter',
  status: { pending: 'En attente', accepted: 'Confirmé', rejected: 'Refusé', cancelled: 'Annulé' },
  client: {
    appointments: 'Mes rendez-vous', noAppointments: 'Aucun rendez-vous pour le moment.', cancel: 'Annuler',
    orders: 'Mes commandes', noOrders: 'Aucune commande pour le moment.',
  },
  mode: { pickup: 'À emporter', delivery: 'Livraison' },
  pro: { requests: 'Demandes reçues', pendingCount: '{{n}} demande(s) en attente.', accept: 'Accepter', reject: 'Refuser' },
  admin: {
    users: 'Utilisateurs', add: 'Ajouter un utilisateur', edit: 'Modifier un utilisateur',
    name: 'Nom', email: 'E-mail', city: 'Ville', role: 'Rôle', status: 'Statut',
    save: 'Enregistrer', addBtn: 'Ajouter', cancel: 'Annuler',
    search: 'Rechercher', allRoles: 'Tous les rôles',
    active: 'Actif', inactive: 'Désactivé', editBtn: 'Modifier', delBtn: 'Supprimer',
    none: 'Aucun utilisateur trouvé.',
    errName: 'Le nom est obligatoire.', errEmail: 'E-mail invalide.', errDup: 'Cet e-mail existe déjà.',
    errSelf: 'Vous ne pouvez pas supprimer votre propre compte.', confirmDelete: 'Supprimer {{name}} ?',
  },
}

export const dashAr = {
  role: { client: 'حريف', professional: 'محترف', admin: 'مسؤول' },
  login: {
    title: 'الدخول',
    demo: 'وضع تجريبي: بلا كلمة سر، وما فما حتى بيانات حقيقية.',
    email: 'البريد الإلكتروني',
    submit: 'ادخل',
  },
  err: {
    notfound: 'ما فما حتى حساب بالبريد هذا.',
    disabled: 'الحساب هذا موقوف.',
    wrongRole: 'الحساب هذا نوعو «{{role}}»، موش «{{chosen}}».',
  },
  hello: { client: 'مرحبا', professional: 'بالتوفيق', admin: 'أهلا بيك' },
  space: 'فضاء {{role}} · بيانات تجريبية',
  logout: 'اخرج',
  status: { pending: 'في الانتظار', accepted: 'مؤكّد', rejected: 'مرفوض', cancelled: 'ملغي' },
  client: {
    appointments: 'مواعيدي', noAppointments: 'ما عندك حتى موعد توّا.', cancel: 'ألغي',
    orders: 'طلباتي', noOrders: 'ما عندك حتى طلب توّا.',
  },
  mode: { pickup: 'تاخذو بيدك', delivery: 'توصيل' },
  pro: { requests: 'الطلبات اللي جاتك', pendingCount: '{{n}} طلب في الانتظار.', accept: 'اقبل', reject: 'ارفض' },
  admin: {
    users: 'المستخدمين', add: 'زيد مستخدم', edit: 'بدّل المستخدم',
    name: 'الاسم', email: 'البريد الإلكتروني', city: 'المدينة', role: 'الدور', status: 'الحالة',
    save: 'سجّل', addBtn: 'زيد', cancel: 'الغي',
    search: 'ابحث', allRoles: 'كل الأدوار',
    active: 'نشيط', inactive: 'موقوف', editBtn: 'بدّل', delBtn: 'امسح',
    none: 'ما لقينا حتى مستخدم.',
    errName: 'الاسم مطلوب.', errEmail: 'البريد الإلكتروني موش صحيح.', errDup: 'البريد هذا موجود من قبل.',
    errSelf: 'ما تنجمش تمسح حسابك.', confirmDelete: 'تمسح {{name}} ؟',
  },
}