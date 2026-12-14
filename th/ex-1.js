/* 
ให้เขียน Function ที่ชื่อว่า sortedFromMinToMax ซึ่งมีคุณสมบัติต่อไปนี้
    - รับ Parameter 1 ตัวคือ numbers
        1. numbers เป็น Array ที่บรรจุตัวเลขที่ยังไม่เรียงลำดับ
    - Function นี้จะเรียงข้อมูลใน numbers จากน้อยไปมาก โดยใช้ Bubble Sort Algorithm และ Return numbers ออกมา
    - เมื่อ Algorithm นี้ทำงาน จะต้องเห็นผลลัพธ์ด้านล่าง
*/

// Start coding here
function sortedFromMinToMax(numbers) {
    const n =  numbers.length;   //ประกาศตัวแปร 
    for (let i = 0; i < n-1; i++) {    //ใช้for loop เพื่อเข้าถึงสมาชิกแต่ละตัว
        for (let j = 0; j < n-1-i; j++) {  //ใช้for loopเพื่อเข้าถึงสมาชิกแต่ละตัวอีกครั้ง & ต้องเอาเลข 2 ตัวมาเทียบกัน 
            if (numbers[j] > numbers[j + 1]) {  //สลับเฉพาะเมื่อตัวซ้ายมากกว่าตัวขวา
                //ตั้งตัวแปรทดเข้ามา เพื่อรับค่าไว้จะได้ assign ค่าต่อได้
                let temp = numbers[j];
                numbers[j] = numbers[j + 1];
                numbers[j + 1] = temp;
            }
        }
    }
    return numbers;
}

const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(sortedFromMinToMax(numbers)); // [11, 12, 22, 25, 34, 64, 90]
