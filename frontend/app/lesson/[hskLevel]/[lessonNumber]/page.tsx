'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

type Vocabulary = {
  word: string;
  pinyin: string;
  meaning: string;
};

type Dialogue = {
  chinese: string;
  pinyin: string;
  english: string;
};

type LessonData = {
  chapter_name: {
    chinese: string;
    pinyin: string;
    english: string;
  };
  vocabulary: Vocabulary[];
  dialogues: {
    text1: Dialogue;
    text2: Dialogue;
    text3: Dialogue;
  };
  grammar: string;
  exercises: string[];
};

// HSK-1 Lesson Database (Lessons 1-15) - 3 dialogues per lesson
const lessonDatabase: Record<string, LessonData> = {
  "1": {
    "chapter_name": {"chinese": "你好", "pinyin": "nǐ hǎo", "english": "Hello"},
    "vocabulary": [
      {"word": "你好", "pinyin": "nǐ hǎo", "meaning": "hello"},
      {"word": "您好", "pinyin": "nín hǎo", "meaning": "hello (polite)"},
      {"word": "你们好", "pinyin": "nǐmen hǎo", "meaning": "hello everyone"},
      {"word": "对不起", "pinyin": "duìbuqǐ", "meaning": "sorry"},
      {"word": "没关系", "pinyin": "méiguānxi", "meaning": "it's okay / no problem"}
    ],
    "dialogues": {
      "text1": {"chinese": "你好！你好！", "pinyin": "nǐ hǎo! nǐ hǎo!", "english": "Hello! Hello!"},
      "text2": {"chinese": "您好！你们好！", "pinyin": "nín hǎo! nǐmen hǎo!", "english": "Hello (polite)! Hello everyone!"},
      "text3": {"chinese": "对不起！没关系。", "pinyin": "duìbuqǐ! méiguānxi.", "english": "Sorry! It's okay."}
    },
    "grammar": "Basic greetings: 你好, 您好, 你们好; apologizing and responding: 对不起 / 没关系.",
    "exercises": ["Translate each greeting.", "Write the pinyin for 对不起 and 没关系."]
  },
  "2": {
    "chapter_name": {"chinese": "谢谢", "pinyin": "xièxie", "english": "Thank you"},
    "vocabulary": [
      {"word": "谢谢", "pinyin": "xièxie", "meaning": "thank you"},
      {"word": "不客气", "pinyin": "bù kèqi", "meaning": "you're welcome"},
      {"word": "请", "pinyin": "qǐng", "meaning": "please"},
      {"word": "再见", "pinyin": "zàijiàn", "meaning": "goodbye"},
      {"word": "早上好", "pinyin": "zǎoshang hǎo", "meaning": "good morning"}
    ],
    "dialogues": {
      "text1": {"chinese": "谢谢！不客气。", "pinyin": "xièxie! bù kèqi.", "english": "Thank you! You're welcome."},
      "text2": {"chinese": "请坐！谢谢。", "pinyin": "qǐng zuò! xièxie.", "english": "Please sit! Thank you."},
      "text3": {"chinese": "早上好！谢谢。", "pinyin": "zǎoshang hǎo! xièxie.", "english": "Good morning! Thank you."}
    },
    "grammar": "Use 谢谢 to express thanks and 不客气 to respond politely.",
    "exercises": ["Translate: Thank you and You're welcome.", "Write dialogues using 请 and 谢谢."]
  },
  "3": {
    "chapter_name": {"chinese": "你叫什么名字？", "pinyin": "nǐ jiào shénme míngzi?", "english": "What's your name?"},
    "vocabulary": [
      {"word": "我", "pinyin": "wǒ", "meaning": "I; me"},
      {"word": "你", "pinyin": "nǐ", "meaning": "you"},
      {"word": "他", "pinyin": "tā", "meaning": "he; him"},
      {"word": "她", "pinyin": "tā", "meaning": "she; her"},
      {"word": "名字", "pinyin": "míngzi", "meaning": "name"}
    ],
    "dialogues": {
      "text1": {"chinese": "你叫什么名字？我叫李华。", "pinyin": "nǐ jiào shénme míngzi? wǒ jiào Lǐ Huá.", "english": "What's your name? My name is Li Hua."},
      "text2": {"chinese": "他叫什么名字？他叫王明。", "pinyin": "tā jiào shénme míngzi? tā jiào Wáng Míng.", "english": "What's his name? His name is Wang Ming."},
      "text3": {"chinese": "她是谁？她是我的老师。", "pinyin": "tā shì shéi? tā shì wǒ de lǎoshī.", "english": "Who is she? She is my teacher."}
    },
    "grammar": "Use 叫 to indicate names; question word 谁 to ask about people.",
    "exercises": ["Introduce yourself in Chinese.", "Translate: What is his/her name?"]
  },
  "4": {
    "chapter_name": {"chinese": "她是我的汉语老师", "pinyin": "tā shì wǒ de hànyǔ lǎoshī", "english": "She is my Chinese teacher"},
    "vocabulary": [
      {"word": "她", "pinyin": "tā", "meaning": "she; her"},
      {"word": "老师", "pinyin": "lǎoshī", "meaning": "teacher"},
      {"word": "学生", "pinyin": "xuésheng", "meaning": "student"},
      {"word": "汉语", "pinyin": "hànyǔ", "meaning": "Chinese language"},
      {"word": "我的", "pinyin": "wǒ de", "meaning": "my; mine"}
    ],
    "dialogues": {
      "text1": {"chinese": "她是我的汉语老师。", "pinyin": "tā shì wǒ de hànyǔ lǎoshī.", "english": "She is my Chinese teacher."},
      "text2": {"chinese": "他是学生吗？是，他是学生。", "pinyin": "tā shì xuésheng ma? shì, tā shì xuésheng.", "english": "Is he a student? Yes, he is a student."},
      "text3": {"chinese": "她是谁？她是老师。", "pinyin": "tā shì shéi? tā shì lǎoshī.", "english": "Who is she? She is the teacher."}
    },
    "grammar": "Use 是 to describe people; question word 谁 to ask identity.",
    "exercises": ["Translate: She is my teacher.", "Ask and answer questions about people using 谁 and 是."]
  },
  "5": {
    "chapter_name": {"chinese": "她女儿今年二十岁", "pinyin": "tā nǚ'ér jīnnián èrshí suì", "english": "Her daughter is 20 years old this year"},
    "vocabulary": [
      {"word": "她", "pinyin": "tā", "meaning": "she; her"},
      {"word": "女儿", "pinyin": "nǚ'ér", "meaning": "daughter"},
      {"word": "今年", "pinyin": "jīnnián", "meaning": "this year"},
      {"word": "岁", "pinyin": "suì", "meaning": "years old"},
      {"word": "多少", "pinyin": "duōshao", "meaning": "how many; how much"}
    ],
    "dialogues": {
      "text1": {"chinese": "她女儿今年二十岁。", "pinyin": "tā nǚ'ér jīnnián èrshí suì.", "english": "Her daughter is 20 years old this year."},
      "text2": {"chinese": "你儿子今年几岁？", "pinyin": "nǐ érzi jīnnián jǐ suì?", "english": "How old is your son this year?"},
      "text3": {"chinese": "他儿子今年十五岁。", "pinyin": "tā érzi jīnnián shíwǔ suì.", "english": "His son is 15 years old this year."}
    },
    "grammar": "Use 岁 to indicate age; 今年 indicates the current year.",
    "exercises": ["Ask: How old is her daughter?", "Write: My son is 12 years old this year."]
  },
  "6": {
    "chapter_name": {"chinese": "我会说汉语", "pinyin": "wǒ huì shuō hànyǔ", "english": "I can speak Chinese"},
    "vocabulary": [
      {"word": "会", "pinyin": "huì", "meaning": "can; be able to"},
      {"word": "说", "pinyin": "shuō", "meaning": "to speak"},
      {"word": "汉语", "pinyin": "hànyǔ", "meaning": "Chinese language"},
      {"word": "英文", "pinyin": "yīngwén", "meaning": "English"},
      {"word": "听", "pinyin": "tīng", "meaning": "to listen"}
    ],
    "dialogues": {
      "text1": {"chinese": "我会说汉语。", "pinyin": "wǒ huì shuō hànyǔ.", "english": "I can speak Chinese."},
      "text2": {"chinese": "你会说英文吗？会，我会说英文。", "pinyin": "nǐ huì shuō yīngwén ma? huì, wǒ huì shuō yīngwén.", "english": "Can you speak English? Yes, I can speak English."},
      "text3": {"chinese": "他会听汉语吗？会，他会听汉语。", "pinyin": "tā huì tīng hànyǔ ma? huì, tā huì tīng hànyǔ.", "english": "Can he understand Chinese? Yes, he can understand Chinese."}
    },
    "grammar": "Use 会 + verb to indicate ability.",
    "exercises": ["Translate: I can speak Chinese.", "Ask a friend: Can you speak English?"]
  },
  "7": {
    "chapter_name": {"chinese": "今天几号", "pinyin": "jīntiān jǐ hào", "english": "What's the date today?"},
    "vocabulary": [
      {"word": "今天", "pinyin": "jīntiān", "meaning": "today"},
      {"word": "明天", "pinyin": "míngtiān", "meaning": "tomorrow"},
      {"word": "昨天", "pinyin": "zuótiān", "meaning": "yesterday"},
      {"word": "号", "pinyin": "hào", "meaning": "day of the month"},
      {"word": "星期", "pinyin": "xīngqī", "meaning": "week; day of the week"}
    ],
    "dialogues": {
      "text1": {"chinese": "今天几号？今天是三号。", "pinyin": "jīntiān jǐ hào? jīntiān shì sān hào.", "english": "What's the date today? Today is the 3rd."},
      "text2": {"chinese": "明天几号？明天是四号。", "pinyin": "míngtiān jǐ hào? míngtiān shì sì hào.", "english": "What's the date tomorrow? Tomorrow is the 4th."},
      "text3": {"chinese": "昨天几号？昨天是二号。", "pinyin": "zuótiān jǐ hào? zuótiān shì èr hào.", "english": "What was the date yesterday? Yesterday was the 2nd."}
    },
    "grammar": "Use 几号 to ask for the day of the month; 今天, 明天, 昨天 indicate time.",
    "exercises": ["Ask and answer: What's today's date?", "Write sentences using 明天 and 昨天."]
  },
  "8": {
    "chapter_name": {"chinese": "我想喝茶", "pinyin": "wǒ xiǎng hē chá", "english": "I want to drink tea"},
    "vocabulary": [
      {"word": "想", "pinyin": "xiǎng", "meaning": "to want; would like to"},
      {"word": "喝", "pinyin": "hē", "meaning": "to drink"},
      {"word": "茶", "pinyin": "chá", "meaning": "tea"},
      {"word": "水", "pinyin": "shuǐ", "meaning": "water"},
      {"word": "咖啡", "pinyin": "kāfēi", "meaning": "coffee"}
    ],
    "dialogues": {
      "text1": {"chinese": "我想喝茶。", "pinyin": "wǒ xiǎng hē chá.", "english": "I want to drink tea."},
      "text2": {"chinese": "你想喝咖啡吗？不，我不想喝咖啡。", "pinyin": "nǐ xiǎng hē kāfēi ma? bù, wǒ bù xiǎng hē kāfēi.", "english": "Do you want to drink coffee? No, I don't want coffee."},
      "text3": {"chinese": "他想喝水吗？是，他想喝水。", "pinyin": "tā xiǎng hē shuǐ ma? shì, tā xiǎng hē shuǐ.", "english": "Does he want water? Yes, he wants water."}
    },
    "grammar": "Use 想 + verb to express desire or want.",
    "exercises": ["Translate: I want to drink tea.", "Ask a friend what they want to drink."]
  },
  "9": {
    "chapter_name": {"chinese": "你儿子在哪儿工作？", "pinyin": "nǐ érzi zài nǎr gōngzuò?", "english": "Where does your son work?"},
    "vocabulary": [
      {"word": "儿子", "pinyin": "érzi", "meaning": "son"},
      {"word": "工作", "pinyin": "gōngzuò", "meaning": "to work; job"},
      {"word": "在哪儿", "pinyin": "zài nǎr", "meaning": "where"},
      {"word": "公司", "pinyin": "gōngsī", "meaning": "company"},
      {"word": "学校", "pinyin": "xuéxiào", "meaning": "school"}
    ],
    "dialogues": {
      "text1": {"chinese": "你儿子在哪儿工作？他在公司工作。", "pinyin": "nǐ érzi zài nǎr gōngzuò? tā zài gōngsī gōngzuò.", "english": "Where does your son work? He works at a company."},
      "text2": {"chinese": "她儿子在学校工作吗？不，她儿子不在学校工作。", "pinyin": "tā érzi zài xuéxiào gōngzuò ma? bù, tā érzi bù zài xuéxiào gōngzuò.", "english": "Does her son work at school? No, he doesn't."},
      "text3": {"chinese": "他在哪儿工作？他在医院工作。", "pinyin": "tā zài nǎr gōngzuò? tā zài yīyuàn gōngzuò.", "english": "Where does he work? He works at the hospital."}
    },
    "grammar": "Use 在 + place + 工作 to indicate where someone works; 在哪儿 asks location.",
    "exercises": ["Ask where someone works and answer.", "Write sentences: My son works at a company."]
  },
  "10": {
    "chapter_name": {"chinese": "我能坐这儿吗？", "pinyin": "wǒ néng zuò zhèr ma?", "english": "May I sit here?"},
    "vocabulary": [
      {"word": "能", "pinyin": "néng", "meaning": "can; may"},
      {"word": "坐", "pinyin": "zuò", "meaning": "to sit"},
      {"word": "这儿", "pinyin": "zhèr", "meaning": "here"},
      {"word": "那儿", "pinyin": "nàr", "meaning": "there"},
      {"word": "可以", "pinyin": "kěyǐ", "meaning": "may; allowed"}
    ],
    "dialogues": {
      "text1": {"chinese": "我能坐这儿吗？可以。", "pinyin": "wǒ néng zuò zhèr ma? kěyǐ.", "english": "May I sit here? Yes."},
      "text2": {"chinese": "你能坐那儿吗？不能。", "pinyin": "nǐ néng zuò nàr ma? bù néng.", "english": "Can you sit there? No."},
      "text3": {"chinese": "他可以坐这里吗？可以，他可以坐这里。", "pinyin": "tā kěyǐ zuò zhèlǐ ma? kěyǐ, tā kěyǐ zuò zhèlǐ.", "english": "May he sit here? Yes, he may."}
    },
    "grammar": "Use 能 or 可以 to ask for permission.",
    "exercises": ["Ask politely if you can sit somewhere.", "Write sentences: Can I sit here?"]
  },
  "11": {
    "chapter_name": {"chinese": "现在几点？", "pinyin": "xiànzài jǐ diǎn?", "english": "What time is it now?"},
    "vocabulary": [
      {"word": "现在", "pinyin": "xiànzài", "meaning": "now"},
      {"word": "点", "pinyin": "diǎn", "meaning": "o'clock"},
      {"word": "分", "pinyin": "fēn", "meaning": "minute"},
      {"word": "早上", "pinyin": "zǎoshang", "meaning": "morning"},
      {"word": "晚上", "pinyin": "wǎnshang", "meaning": "evening"}
    ],
    "dialogues": {
      "text1": {"chinese": "现在几点？现在八点。", "pinyin": "xiànzài jǐ diǎn? xiànzài bā diǎn.", "english": "What time is it now? It's 8 o'clock."},
      "text2": {"chinese": "现在几点？现在九点半。", "pinyin": "xiànzài jǐ diǎn? xiànzài jiǔ diǎn bàn.", "english": "What time is it now? It's 9:30."},
      "text3": {"chinese": "你几点去上班？我七点去。", "pinyin": "nǐ jǐ diǎn qù shàngbān? wǒ qī diǎn qù.", "english": "What time do you go to work? I go at 7 o'clock."}
    },
    "grammar": "Use 几点 to ask time; add 半 for half past the hour.",
    "exercises": ["Ask the time and answer.", "Write sentences: I go to work at 8 o'clock."]
  },
  "12": {
    "chapter_name": {"chinese": "明天天气怎么样？", "pinyin": "míngtiān tiānqì zěnmeyàng?", "english": "How is the weather tomorrow?"},
    "vocabulary": [
      {"word": "明天", "pinyin": "míngtiān", "meaning": "tomorrow"},
      {"word": "天气", "pinyin": "tiānqì", "meaning": "weather"},
      {"word": "怎么样", "pinyin": "zěnmeyàng", "meaning": "how about; how is it"},
      {"word": "冷", "pinyin": "lěng", "meaning": "cold"},
      {"word": "热", "pinyin": "rè", "meaning": "hot"}
    ],
    "dialogues": {
      "text1": {"chinese": "明天天气怎么样？明天会下雨。", "pinyin": "míngtiān tiānqì zěnmeyàng? míngtiān huì xià yǔ.", "english": "How is the weather tomorrow? It will rain tomorrow."},
      "text2": {"chinese": "今天很冷，明天会热吗？会。", "pinyin": "jīntiān hěn lěng, míngtiān huì rè ma? huì.", "english": "It's cold today. Will it be hot tomorrow? Yes."},
      "text3": {"chinese": "明天天气怎么样？晴天。", "pinyin": "míngtiān tiānqì zěnmeyàng? qíngtiān.", "english": "How is the weather tomorrow? Sunny."}
    },
    "grammar": "Use 怎么样 to ask about weather; 会 indicates future occurrence.",
    "exercises": ["Ask about tomorrow's weather.", "Write sentences using 今天 and 明天."]
  },
  "13": {
    "chapter_name": {"chinese": "他在学做中国菜呢", "pinyin": "tā zài xué zuò zhōngguó cài ne", "english": "He is learning to cook Chinese food"},
    "vocabulary": [
      {"word": "学", "pinyin": "xué", "meaning": "to learn"},
      {"word": "做", "pinyin": "zuò", "meaning": "to do; to make"},
      {"word": "中国菜", "pinyin": "zhōngguó cài", "meaning": "Chinese food"},
      {"word": "在", "pinyin": "zài", "meaning": "indicates action in progress"},
      {"word": "呢", "pinyin": "ne", "meaning": "particle indicating ongoing action"}
    ],
    "dialogues": {
      "text1": {"chinese": "他在学做中国菜呢。", "pinyin": "tā zài xué zuò zhōngguó cài ne.", "english": "He is learning to cook Chinese food."},
      "text2": {"chinese": "你在学做什么？我在学做中国菜。", "pinyin": "nǐ zài xué zuò shénme? wǒ zài xué zuò zhōngguó cài.", "english": "What are you learning to cook? I'm learning to cook Chinese food."},
      "text3": {"chinese": "他在做作业吗？不，他在学做菜。", "pinyin": "tā zài zuò zuòyè ma? bù, tā zài xué zuò cài.", "english": "Is he doing homework? No, he's learning to cook."}
    },
    "grammar": "Use 在 + verb + 呢 to indicate ongoing action.",
    "exercises": ["Describe what someone is doing.", "Write: I am learning to cook."]
  },
  "14": {
    "chapter_name": {"chinese": "她买了不少衣服", "pinyin": "tā mǎi le bù shǎo yīfu", "english": "She has bought quite a few clothes"},
    "vocabulary": [
      {"word": "买", "pinyin": "mǎi", "meaning": "to buy"},
      {"word": "了", "pinyin": "le", "meaning": "particle indicating completed action"},
      {"word": "不少", "pinyin": "bù shǎo", "meaning": "quite a few; many"},
      {"word": "衣服", "pinyin": "yīfu", "meaning": "clothes"},
      {"word": "商店", "pinyin": "shāngdiàn", "meaning": "store; shop"}
    ],
    "dialogues": {
      "text1": {"chinese": "她买了不少衣服。", "pinyin": "tā mǎi le bù shǎo yīfu.", "english": "She has bought quite a few clothes."},
      "text2": {"chinese": "你买了什么？我买了书和衣服。", "pinyin": "nǐ mǎi le shénme? wǒ mǎi le shū hé yīfu.", "english": "What did you buy? I bought books and clothes."},
      "text3": {"chinese": "他买了很多东西吗？是，他买了很多东西。", "pinyin": "tā mǎi le hěn duō dōngxi ma? shì, tā mǎi le hěn duō dōngxi.", "english": "Did he buy a lot? Yes, he bought a lot."}
    },
    "grammar": "Use 了 after a verb to indicate completed action; 不少 indicates quantity.",
    "exercises": ["Ask: What did she buy?", "Write: I bought books and clothes."]
  },
  "15": {
    "chapter_name": {"chinese": "我是坐飞机来的", "pinyin": "wǒ shì zuò fēijī lái de", "english": "I came here by air"},
    "vocabulary": [
      {"word": "坐", "pinyin": "zuò", "meaning": "to take (transportation)"},
      {"word": "飞机", "pinyin": "fēijī", "meaning": "airplane"},
      {"word": "来", "pinyin": "lái", "meaning": "to come"},
      {"word": "火车", "pinyin": "huǒchē", "meaning": "train"},
      {"word": "汽车", "pinyin": "qìchē", "meaning": "car; bus"}
    ],
    "dialogues": {
      "text1": {"chinese": "我是坐飞机来的。", "pinyin": "wǒ shì zuò fēijī lái de.", "english": "I came here by air."},
      "text2": {"chinese": "你怎么来的？我坐火车来的。", "pinyin": "nǐ zěnme lái de? wǒ zuò huǒchē lái de.", "english": "How did you come here? I came by train."},
      "text3": {"chinese": "他是坐汽车来的？不是，他是坐飞机来的。", "pinyin": "tā shì zuò qìchē lái de? bù shì, tā shì zuò fēijī lái de.", "english": "Did he come by car? No, he came by airplane."}
    },
    "grammar": "Use 是…来的 to indicate how someone arrived; 坐 + transportation indicates travel method.",
    "exercises": ["Ask: How did you come here?", "Write: I came here by bus/plane/train."]
  }
};

export default function LessonPage() {
  const params = useParams();
  const hskLevel = params.hskLevel as string;
  const lessonNumber = params.lessonNumber as string;

  const [activeTab, setActiveTab] = useState(0);
  const [aiQuestion, setAiQuestion] = useState('');

  // Get lesson data
  const lessonData = lessonDatabase[lessonNumber];
  
  if (!lessonData) {
    return <div className="min-h-screen flex items-center justify-center"><p className="text-xl">Lesson {lessonNumber} not found</p></div>;
  }

  // Handle tab click
  const handleTabClick = (tabIndex: number) => {
    console.log('Tab clicked:', tabIndex);
    setActiveTab(tabIndex);
  };

  // Get current dialogue based on active tab (text1, text2, or text3)
  const dialogueKeys = ['text1', 'text2', 'text3'] as const;
  const currentDialogue = lessonData.dialogues[dialogueKeys[activeTab]];
  
  console.log('Current Active Tab:', activeTab, 'Current Dialogue:', currentDialogue);

  // Use chapter name for banner display
  const bannerChinese = lessonData.chapter_name.chinese;
  const bannerPinyin = lessonData.chapter_name.pinyin;
  const bannerMeaning = lessonData.chapter_name.english;

  return (
    <div className="min-h-screen bg-white">
      {/* Large Red Banner with Chapter Details in the Middle */}
      <div className="w-full bg-red-600 py-8 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="flex-1"></div>
          
          {/* Chapter Name in the Middle with Lesson Number */}
          <div className="flex items-center gap-4">
            <span className="text-white text-[80px] font-bold leading-none">{lessonNumber}</span>
            <div className="text-left">
              <p className="text-white text-[20px] font-bold leading-tight">{bannerChinese}</p>
              <p className="text-white text-[15px] font-bold leading-tight mt-1">{bannerPinyin}</p>
              <p className="text-white text-[13px] leading-tight mt-1">{bannerMeaning}</p>
            </div>
          </div>

          <div className="flex-1 flex justify-end">
            <Link href={`/lesson/${hskLevel}/${parseInt(lessonNumber) + 1}`} className="bg-white px-6 py-2 rounded text-black text-[15px] font-medium hover:bg-gray-100">next lesson &gt;</Link>
          </div>
        </div>
      </div>

      {/* Tabs Bar - 3 Tabs */}
      <div className="w-full bg-white py-4 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-0 w-[300px]">
            <button 
              type="button"
              onClick={() => handleTabClick(0)} 
              className={`flex-1 h-[35px] text-white text-[20px] font-normal transition-colors cursor-pointer ${activeTab === 0 ? 'bg-red-600' : 'bg-gray-300'}`}
              style={{ borderRadius: '4px 0 0 4px' }}
            >
              text 1
            </button>
            <button 
              type="button"
              onClick={() => handleTabClick(1)} 
              className={`flex-1 h-[35px] text-white text-[20px] font-normal transition-colors cursor-pointer ${activeTab === 1 ? 'bg-red-600' : 'bg-gray-300'}`}
            >
              text 2
            </button>
            <button 
              type="button"
              onClick={() => handleTabClick(2)} 
              className={`flex-1 h-[35px] text-white text-[20px] font-normal transition-colors cursor-pointer ${activeTab === 2 ? 'bg-red-600' : 'bg-gray-300'}`}
              style={{ borderRadius: '0 4px 4px 0' }}
            >
              text 3
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 pb-8">
        <div className="grid grid-cols-2 gap-6">
          {/* Left Panel */}
          <div className="border border-red-600 rounded-[11px]">
            <div className="p-6 border-b border-red-600">
              <div className="w-full bg-gray-300 rounded h-[156px] flex items-center justify-center text-gray-400">Lesson {lessonNumber} - {lessonData.vocabulary[0]?.word}</div>
            </div>
            <div className="p-6">
              {/* Dialogue Display */}
              <div className="space-y-3 mb-6">
                <div className="mb-2 text-sm text-gray-500 bg-yellow-100 p-2 rounded">
                  Active Tab: text {activeTab + 1}
                </div>
                <div className="bg-white p-4 rounded border border-gray-200">
                  {(() => {
                    const dialogues = [
                      lessonData.dialogues.text1,
                      lessonData.dialogues.text2,
                      lessonData.dialogues.text3
                    ];
                    const currentDia = dialogues[activeTab];
                    return (
                      <>
                        <p className="text-[15px] font-bold opacity-65 mb-2">{currentDia.pinyin}</p>
                        <p className="text-[20px] font-bold mb-2">{currentDia.chinese}</p>
                        <p className="text-[13px] text-gray-600 italic">{currentDia.english}</p>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Vocabulary List */}
              <div className="mb-4 p-4 bg-gray-50 rounded">
                <p className="text-[15px] font-bold mb-2">Vocabulary:</p>
                <div className="space-y-1">
                  {lessonData.vocabulary.map((vocab, idx) => (
                    <div key={idx} className="text-[13px]"><span className="font-bold">{vocab.word}</span> ({vocab.pinyin}) - {vocab.meaning}</div>
                  ))}
                </div>
              </div>

              {/* Grammar */}
              <div className="mb-4 p-4 bg-blue-50 rounded">
                <p className="text-[15px] font-bold mb-2">Grammar:</p>
                <p className="text-[13px]">{lessonData.grammar}</p>
              </div>

              {/* Audio/Video Buttons */}
              <div className="flex gap-2">
                <button className="bg-red-600 text-white px-4 py-1 rounded text-[10px] font-medium hover:bg-red-700">play</button>
                <button className="bg-red-600 text-white px-4 py-1 rounded text-[10px] font-medium hover:bg-red-700">watch</button>
              </div>
            </div>
          </div>

          {/* Right Panel - AI */}
          <div className="border border-red-600 rounded-[11px] overflow-hidden bg-gray-100">
            <div className="bg-white border-b border-red-600 px-4 py-2 rounded-t-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold">Ask to ai:</span>
                <span className="text-[13px] font-medium">ask ai for explanation</span>
              </div>
            </div>
            <div className="p-6 h-[400px] overflow-y-auto">
              <div className="space-y-3">
                <div className="bg-white p-3 rounded shadow-sm">
                  <p className="text-sm font-semibold mb-1">💡 Try asking:</p>
                  <ul className="text-xs space-y-1 text-gray-600">
                    <li>• Explain the grammar: {lessonData.grammar.substring(0, 30)}...</li>
                    <li>• How do I pronounce "{lessonData.vocabulary[0]?.word}"?</li>
                    <li>• Give me example sentences</li>
                    <li>• What's the difference between similar words?</li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                  <p className="text-xs"><strong>Exercises:</strong></p>
                  <ul className="text-xs mt-1 space-y-1">
                    {lessonData.exercises.map((ex, idx) => (<li key={idx}>• {ex}</li>))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white border-t border-gray-300">
              <div className="flex items-center gap-2">
                <input type="text" value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} placeholder="ask any question......." className="flex-1 px-4 py-2 border border-gray-300 rounded text-[11px] text-gray-500 focus:outline-none focus:border-red-600" />
                <button className="w-12 h-12 bg-gray-300 hover:bg-gray-400 flex items-center justify-center rounded">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
