const quizData = [
    // 1. Definition & Overview (1-10)
    {
        question: "Computational Thinking (การคิดเชิงคำนวณ) คืออะไร?",
        options: [
            "การเขียนโปรแกรมคอมพิวเตอร์อย่างเดียว",
            "กระบวนการคิดแก้ปัญหาอย่างเป็นระบบ เพื่อให้มนุษย์หรือคอมพิวเตอร์เข้าใจและแก้ไขได้",
            "การใช้เครื่องคิดเลขในการแก้สมการทางคณิตศาสตร์",
            "การซ่อมคอมพิวเตอร์เมื่อพัง"
        ],
        answer: 1
    },
    {
        question: "เป้าหมายหลักของการคิดเชิงคำนวณคืออะไร?",
        options: [
            "เพื่อสร้างหุ่นยนต์",
            "เพื่อแก้ปัญหาที่ซับซ้อนให้มีประสิทธิภาพและนำไปใช้ซ้ำได้",
            "เพื่อจดจำข้อมูลให้ได้มากที่สุด",
            "เพื่อทำลายล้างข้อมูลที่ไม่จำเป็น"
        ],
        answer: 1
    },
    {
        question: "ข้อใด *ไม่ใช่* องค์ประกอบหลักของการคิดเชิงคำนวณ?",
        options: [
            "Decomposition",
            "Pattern Recognition",
            "Critical Thinking",
            "Abstraction"
        ],
        answer: 2
    },
    {
        question: "Computational Thinking มีประโยชน์กับใครมากที่สุด?",
        options: [
            "โปรแกรมเมอร์เท่านั้น",
            "นักวิทยาศาสตร์เท่านั้น",
            "ทุกคนที่ต้องการทักษะการแก้ปัญหาในชีวิตประจำวันและโปรแกรมมิ่ง",
            "ครูสอนคอมพิวเตอร์"
        ],
        answer: 2
    },
    {
        question: "การคิดเชิงคำนวณช่วยในการเรียนรู้วิชาอื่นๆ ได้หรือไม่?",
        options: [
            "ไม่ได้ ใช้ได้แค่กับวิชาคอมพิวเตอร์",
            "ได้ ช่วยให้จัดลำดับความคิดและแก้โจทย์ปัญหาในวิชาต่างๆ ได้ดีขึ้น",
            "ไม่ได้ เพราะจะทำให้สับสน",
            "ได้ แต่เฉพาะวิชาคณิตศาสตร์เท่านั้น"
        ],
        answer: 1
    },
    {
        question: "Coding กับ Computational Thinking เหมือนกันหรือไม่?",
        options: [
            "เหมือนกัน 100%",
            "ไม่เหมือนกัน Coding คือการเขียนคำสั่ง แต่ CT คือกระบวนการคิดก่อนเขียนคำสั่ง",
            "Coding ยากกว่า CT",
            "CT ยากกว่า Coding"
        ],
        answer: 1
    },
    {
        question: "ทักษะใดที่เน้นการตัดรายละเอียดที่ไม่จำเป็นออก?",
        options: [
            "Decomposition",
            "Abstraction",
            "Algorithm Design",
            "Pattern Recognition"
        ],
        answer: 1
    },
    {
        question: "ทักษะใดที่เน้น 'การแตกปัญหาใหญ่เป็นปัญหาย่อย'?",
        options: [
            "Decomposition",
            "Abstraction",
            "Algorithm Design",
            "Pattern Recognition"
        ],
        answer: 0
    },
    {
        question: "หากต้องการทำแกงส้ม ขั้นตอนการทำแกงส้มจัดเป็นองค์ประกอบใด?",
        options: [
            "Decomposition",
            "Abstraction",
            "Algorithm Design",
            "Pattern Recognition"
        ],
        answer: 2
    },
    {
        question: "การสังเกตว่ารถยนต์ทุกคันมีล้อ 4 ล้อ เหมือนกัน จัดเป็นองค์ประกอบใด?",
        options: [
            "Decomposition",
            "Abstraction",
            "Algorithm Design",
            "Pattern Recognition"
        ],
        answer: 3
    },

    // 2. The 4 Pillars (11-30)
    // - Decomposition
    {
        question: "Decomposition หมายถึงอะไร?",
        options: [
            "การแตกปัญหาใหญ่เป็นปัญหาย่อย",
            "การหารูปแบบ",
            "การเขียนโปรแกรม",
            "การตัดรายละเอียด"
        ],
        answer: 0
    },
    {
        question: "ข้อใดเป็นตัวอย่างของ Decomposition?",
        options: [
            "การวางแผนจัดงานวันเกิดโดยแบ่งเป็นเรื่อง อาหาร, สถานที่ และแขก",
            "การวาดรูปรถมอเตอร์ไซค์",
            "การดูแผนที่ google map",
            "การท่องจำสูตรคูณ"
        ],
        answer: 0
    },
    {
        question: "ประโยชน์ของ Decomposition คืออะไร?",
        options: [
            "ทำให้ปัญหาดูซับซ้อนขึ้น",
            "ทำให้แก้ปัญหาได้ยากขึ้น",
            "ทำให้เห็นรายละเอียดของปัญหาชัดเจนขึ้นและแก้ได้ที่เปราะง่าย",
            "ไม่ต้องทำอะไรเลย"
        ],
        answer: 2
    },
    {
        question: "ในการสร้างบ้าน การแบ่งงานเป็น งานโครงสร้าง, งานไฟฟ้า, งานประปา คือหลักการใด?",
        options: [
            "Abstraction",
            "Decomposition",
            "Pattern Recognition",
            "Algorithm Design"
        ],
        answer: 1
    },
    {
        question: "หากจะเขียนรายงาน การแบ่งหัวข้อเป็น คำนำ, เนื้อหา, สรุป คือหลักการใด?",
        options: [
            "Pattern Recognition",
            "Algorithm Design",
            "Decomposition",
            "Abstraction"
        ],
        answer: 2
    },

    // - Pattern Recognition
    {
        question: "Pattern Recognition หมายถึงอะไร?",
        options: [
            "การออกแบบขั้นตอน",
            "การจดจำรูปแบบและความคล้ายคลึง",
            "การย่อความ",
            "การแตกปัญหา"
        ],
        answer: 1
    },
    {
        question: "การทำนายสภาพอากาศโดยดูจากเมฆฝน เป็นการใช้ทักษะใด?",
        options: [
            "Algorithm Design",
            "Decomposition",
            "Pattern Recognition",
            "Abstraction"
        ],
        answer: 2
    },
    {
        question: "ข้อใดคือประโยชน์ของ Pattern Recognition?",
        options: [
            "ทำให้เราต้องเริ่มแก้ปัญหาใหม่ตั้งแต่ต้นทุกครั้ง",
            "ช่วยให้ทำนายแนวโน้มและใช้วิธีแก้ปัญหาเดิมซ้ำได้",
            "ทำให้งานช้าลง",
            "ทำให้สับสนกับข้อมูลใหม่"
        ],
        answer: 1
    },
    {
        question: "นักเรียนเทียบวิธีการแก้โจทย์คณิตข้อนี้ กับข้อที่เคยทำมาก่อน คือหลักการใด?",
        options: [
            "Abstraction",
            "Algorithm Design",
            "Pattern Recognition",
            "Decomposition"
        ],
        answer: 2
    },
    {
        question: "การจำแนกสัตว์เป็น สัตว์บก, สัตว์น้ำ, สัตว์ปีก ใช้หลักการใด?",
        options: [
            "Pattern Recognition",
            "Decomposition",
            "Abstraction",
            "Algorithm Design"
        ],
        answer: 0
    },

    // - Abstraction
    {
        question: "Abstraction หมายถึงอะไร?",
        options: [
            "การเขียนโค้ดยาวๆ",
            "การคิดเชิงนามธรรม หรือการมุ่งเน้นสาระสำคัญ",
            "การจดจำทุกรายละเอียด",
            "การแบ่งกลุ่มงาน"
        ],
        answer: 1
    },
    {
        question: "การดูแผนที่รถไฟฟ้า ซึ่งบอกแค่สถานีและการเชื่อมต่อ โดยไม่บอกตึกรอบข้าง คือหลักการใด?",
        options: [
            "Pattern Recognition",
            "Abstraction",
            "Decomposition",
            "Algorithm Design"
        ],
        answer: 1
    },
    {
        question: "ข้อใดคือหัวใจสำคัญของ Abstraction?",
        options: [
            "ใส่ทุกรายละเอียด",
            "ตัดรายละเอียดที่ไม่จำเป็นทิ้ง (Ignore irrelevant details)",
            "ทำให้ภาพดูสมจริงที่สุด",
            "ลอกเลียนแบบธรรมชาติ"
        ],
        answer: 1
    },
    {
        question: "การวาดรูปคนแบบกางปลา (Stick figure) เพื่อสื่อท่าทาง เป็นการใช้ทักษะใด?",
        options: [
            "Decomposition",
            "Pattern Recognition",
            "Abstraction",
            "Algorithm Design"
        ],
        answer: 2
    },
    {
        question: "เมื่อเราพูดถึง 'รถยนต์' เรานึกถึงพาหนะมีล้อที่ขับเคลื่อนได้ โดยไม่สนยี่ห้อหรือสี คือการคิดแบบใด?",
        options: [
            "Abstraction",
            "Decomposition",
            "Pattern Recognition",
            "Algorithm Design"
        ],
        answer: 0
    },

    // - Algorithm Design
    {
        question: "Algorithm Design หมายถึงอะไร?",
        options: [
            "การออกแบบกราฟิก",
            "การออกแบบขั้นตอนวิธี เพื่อแก้ปัญหาเป็นลำดับ",
            "การสุ่มเลือกวิธีแก้ปัญหา",
            "การใช้คอมพิวเตอร์ทำงานแทนคน"
        ],
        answer: 1
    },
    {
        question: "คู่มือการประกอบเฟอร์นิเจอร์ เป็นตัวอย่างของอะไร?",
        options: [
            "Algorithm",
            "Pattern",
            "Abstract Art",
            "Decomposition"
        ],
        answer: 0
    },
    {
        question: "ข้อใด *ไม่ใช่* คุณสมบัติที่ดีของ Algorithm?",
        options: [
            "ชัดเจน ไม่กำกวม",
            "มีลำดับขั้นตอนแน่นอน",
            "มีความซับซ้อนจนไม่มีใครเข้าใจ",
            "มีจุดเริ่มต้นและจุดสิ้นสุด"
        ],
        answer: 2
    },
    {
        question: "Flowchart (ผังงาน) มักใช้ในการแสดงผลของหลักการใด?",
        options: [
            "Pattern Recognition",
            "Abstraction",
            "Algorithm Design",
            "Decomposition"
        ],
        answer: 2
    },
    {
        question: "สูตรการหาพื้นที่สี่เหลี่ยม (กว้าง x ยาว) ถือเป็น Algorithm หรือไม่?",
        options: [
            "เป็น",
            "ไม่เป็น",
            "เป็นแค่สูตรคณิตศาสตร์",
            "ไม่มีข้อถูก"
        ],
        answer: 0
    },


    // 3. Importance & Application (31-40)
    {
        question: "ทำไม CT ถึงสำคัญในศตวรรษที่ 21?",
        options: [
            "เพราะทุกคนต้องเป็นโปรแกรมเมอร์",
            "เพราะช่วยให้รับมือและแก้ปัญหาที่ซับซ้อนในยุคดิจิทัลได้",
            "เพราะคอมพิวเตอร์จะครองโลก",
            "เพราะเป็นวิชาบังคับ"
        ],
        answer: 1
    },
    {
        question: "CT ช่วยพัฒนาทักษะ Creativity (ความคิดสร้างสรรค์) ได้อย่างไร?",
        options: [
            "ไม่ได้ช่วยอะไรเลย",
            "ช่วยให้คิดหาวิธีแก้ปัญหาใหม่ๆ ที่เป็นไปได้และมีประสิทธิภาพ",
            "ช่วยให้วาดรูปสวยขึ้น",
            "ช่วยให้ร้องเพลงเพราะขึ้น"
        ],
        answer: 1
    },
    {
        question: "การ Debug โปรแกรม (หาข้อผิดพลาด) ต้องใช้ทักษะใดมากที่สุด?",
        options: [
            "การคิดเชิงคำนวณ (วิเคราะห์สาเหตุและไล่ลำดับ)",
            "การท่องจำ",
            "การเดา",
            "ดวง"
        ],
        answer: 0
    },
    {
        question: "AI (ปัญญาประดิษฐ์) เกี่ยวข้องกับ CT อย่างไร?",
        options: [
            "ไม่เกี่ยวข้องกัน",
            "CT เป็นพื้นฐานแนวคิดในการสร้างและเข้าใจการทำงานของ AI",
            "AI คือพ่อของ CT",
            "CT คือโปรแกรมไวรัส"
        ],
        answer: 1
    },
    {
        question: "หากเราแก้ปัญหาโดยไม่มี CT ผลลัพธ์มักจะเป็นอย่างไร?",
        options: [
            "แก้ปัญหาได้รวดเร็ว",
            "แก้ปัญหาแบบสะเปะสะปะ ไม่มีหลักการ และอาจผิดพลาดบ่อย",
            "ประหยัดเวลา",
            "ได้ผลลัพธ์ที่ดีเสมอ"
        ],
        answer: 1
    },
    {
        question: "ข้อใดเป็นทักษะที่นายจ้างมองหา และเกี่ยวข้องกับ CT?",
        options: [
            "Problem Solving (การแก้ปัญหา)",
            "Sleeping (การนอนหลับ)",
            "Eating (การกินจุ)",
            "Talking (การคุยเก่ง)"
        ],
        answer: 0
    },
    {
        question: "Google Search ใช้หลักการใดในการค้นหาข้อมูล?",
        options: [
            "ใช้ Algorithm ในการจัดอันดับและค้นหา",
            "ใช้คนนั่งหาทีละเว็บ",
            "ใช้การสุ่ม",
            "ใช้เวทมนตร์"
        ],
        answer: 0
    },
    {
        question: "หากต้องการสอนหุ่นยนต์เดิน ต้องใช้หลักการใดสั่งงาน?",
        options: [
            "บอกปากเปล่า",
            "เขียน Algorithm เป็นลำดับคำสั่งที่ชัดเจน",
            "วาดรูปให้ดู",
            "เปิดเพลงให้ฟัง"
        ],
        answer: 1
    },
    {
        question: "เด็กประถมสามารถเรียนรู้ Computational Thinking ได้หรือไม่?",
        options: [
            "ไม่ได้ ยากเกินไป",
            "ได้ ผ่านเกมหรือกิจกรรม Unplugged (ไม่ใช้คอมพิวเตอร์)",
            "ต้องรอขึ้นมัธยม",
            "เรียนได้แต่ต้องเขียนโค้ดเป็นก่อน"
        ],
        answer: 1
    },
    {
        question: "สรุปแล้ว Computational Thinking คืออะไร?",
        options: [
            "ทักษะการคิดที่เป็นระบบ เพื่อแก้ปัญหาอย่างมีประสิทธิภาพ",
            "วิชาคอมพิวเตอร์",
            "การเขียนโค้ด",
            "การซ่อมคอม"
        ],
        answer: 0
    }
];
