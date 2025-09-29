export interface Article {
  id: string;
  title: {
    fr: string;
    ar: string;
  };
  excerpt: {
    fr: string;
    ar: string;
  };
  content: {
    fr: string;
    ar: string;
  };
  imageUrl: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: number;
  trending: boolean;
}

export const mockArticles: Article[] = [
  {
    id: '1',
    title: {
      fr: 'Les nouvelles technologies révolutionnent le journalisme moderne',
      ar: 'التقنيات الجديدة تثور الصحافة الحديثة'
    },
    excerpt: {
      fr: 'Une analyse approfondie de l\'impact des nouvelles technologies sur le monde du journalisme et les médias.',
      ar: 'تحليل عميق لتأثير التقنيات الجديدة على عالم الصحافة والإعلام.'
    },
    content: {
      fr: 'Le journalisme connaît une transformation sans précédent grâce aux nouvelles technologies. L\'intelligence artificielle, la réalité virtuelle et les plateformes numériques redéfinissent la façon dont nous consommons et produisons l\'information...',
      ar: 'تشهد الصحافة تحولاً غير مسبوق بفضل التقنيات الجديدة. الذكاء الاصطناعي والواقع الافتراضي والمنصات الرقمية تعيد تعريف الطريقة التي نستهلك ونتج بها المعلومات...'
    },
    imageUrl: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
    category: 'science',
    author: 'Marie Dubois',
    publishedAt: '2025-01-15T10:00:00Z',
    readTime: 8,
    trending: true
  },
  {
    id: '2',
    title: {
      fr: 'L\'économie mondiale face aux défis climatiques',
      ar: 'الاقتصاد العالمي يواجه التحديات المناخية'
    },
    excerpt: {
      fr: 'Comment les entreprises s\'adaptent aux nouveaux enjeux environnementaux et économiques.',
      ar: 'كيف تتكيف الشركات مع التحديات البيئية والاقتصادية الجديدة.'
    },
    content: {
      fr: 'Les changements climatiques imposent de nouveaux défis à l\'économie mondiale. Les entreprises doivent repenser leurs modèles économiques pour s\'adapter à cette nouvelle réalité...',
      ar: 'تفرض التغيرات المناخية تحديات جديدة على الاقتصاد العالمي. يجب على الشركات إعادة التفكير في نماذجها الاقتصادية للتكيف مع هذا الواقع الجديد...'
    },
    imageUrl: 'https://images.pexels.com/photos/256302/pexels-photo-256302.jpeg',
    category: 'economy',
    author: 'Ahmed Al-Rashid',
    publishedAt: '2025-01-14T15:30:00Z',
    readTime: 12,
    trending: true
  },
  {
    id: '3',
    title: {
      fr: 'Révolution dans les soins de santé numériques',
      ar: 'ثورة في الرعاية الصحية الرقمية'
    },
    excerpt: {
      fr: 'Les innovations technologiques transforment la médecine et améliorent l\'accès aux soins.',
      ar: 'الابتكارات التكنولوجية تحول الطب وتحسن الوصول إلى الرعاية.'
    },
    content: {
      fr: 'La télémédecine et les applications de santé révolutionnent la façon dont nous accédons aux soins médicaux...',
      ar: 'الطب عن بُعد وتطبيقات الصحة تحدث ثورة في طريقة وصولنا للرعاية الطبية...'
    },
    imageUrl: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg',
    category: 'health',
    author: 'Dr. Sarah Johnson',
    publishedAt: '2025-01-13T09:15:00Z',
    readTime: 6,
    trending: false
  },
  {
    id: '4',
    title: {
      fr: 'Les enjeux géopolitiques du 21ème siècle',
      ar: 'القضايا الجيوسياسية للقرن الحادي والعشرين'
    },
    excerpt: {
      fr: 'Une analyse des tensions internationales et des alliances stratégiques contemporaines.',
      ar: 'تحليل للتوترات الدولية والتحالفات الإستراتيجية المعاصرة.'
    },
    content: {
      fr: 'Le monde contemporain fait face à des défis géopolitiques complexes qui redessinent les équilibres internationaux...',
      ar: 'يواجه العالم المعاصر تحديات جيوسياسية معقدة تعيد رسم التوازنات الدولية...'
    },
    imageUrl: 'https://images.pexels.com/photos/1884583/pexels-photo-1884583.jpeg',
    category: 'international',
    author: 'Jean-Pierre Martin',
    publishedAt: '2025-01-12T14:20:00Z',
    readTime: 10,
    trending: false
  },
  {
    id: '5',
    title: {
      fr: 'Le championnat national de football démarre',
      ar: 'بطولة كرة القدم الوطنية تنطلق'
    },
    excerpt: {
      fr: 'Tout ce qu\'il faut savoir sur la nouvelle saison sportive qui s\'annonce passionnante.',
      ar: 'كل ما تحتاج لمعرفته عن الموسم الرياضي الجديد الذي يبدو مثيراً.'
    },
    content: {
      fr: 'La nouvelle saison du championnat national de football promet d\'être riche en émotions...',
      ar: 'الموسم الجديد لبطولة كرة القدم الوطنية يعد بأن يكون غنياً بالإثارة...'
    },
    imageUrl: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg',
    category: 'sports',
    author: 'Omar Benali',
    publishedAt: '2025-01-11T18:00:00Z',
    readTime: 5,
    trending: true
  },
  {
    id: '6',
    title: {
      fr: 'Nouvelles réformes politiques annoncées',
      ar: 'إعلان إصلاحات سياسية جديدة'
    },
    excerpt: {
      fr: 'Le gouvernement présente son plan de réformes pour moderniser les institutions.',
      ar: 'الحكومة تقدم خطة إصلاحاتها لتحديث المؤسسات.'
    },
    content: {
      fr: 'Dans un discours officiel, le gouvernement a dévoilé ses nouvelles mesures de réforme...',
      ar: 'في خطاب رسمي، كشفت الحكومة عن إجراءات الإصلاح الجديدة...'
    },
    imageUrl: 'https://images.pexels.com/photos/1550648/pexels-photo-1550648.jpeg',
    category: 'politics',
    author: 'Fatima Al-Zahra',
    publishedAt: '2025-01-10T12:30:00Z',
    readTime: 7,
    trending: false
  }
];

export const categories = [
  { id: 'home', icon: 'Home' },
  { id: 'politics', icon: 'Vote' },
  { id: 'economy', icon: 'TrendingUp' },
  { id: 'national', icon: 'MapPin' },
  { id: 'sports', icon: 'Trophy' },
  { id: 'international', icon: 'Globe' },
  { id: 'health', icon: 'Heart' },
  { id: 'science', icon: 'Beaker' },
  { id: 'media', icon: 'Tv' },
  { id: 'religion', icon: 'BookOpen' }
];