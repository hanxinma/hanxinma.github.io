

let 自动模式 = "开"



let 页面路径 = window.location.pathname;

let 存储键 = '页面数据_' + 页面路径;
let 页面数据 = JSON.parse(localStorage.getItem(存储键)) || { 根队列: 根队列1, 答对总分数: 0 };

if (页面数据.根队列 === null || 页面数据.根队列 === undefined) {
        页面数据.根队列 = 根队列1;
}



let 根队列 = 页面数据.根队列;
var 答对总分数 = 页面数据.答对总分数;

// ===== 选学题库（规则 36 / 注意的字 108 / 成字测试 63）=====
// 这三套题原来是三个独立页面，现在搬进同一个练习区：换队列就是换题，
// 题库文件是 ./xuexi_tiku.js，必须在引擎之前加载。
let 题库数据 = (typeof window !== 'undefined' && window.汉心题库) || {};
let 题库说明 = (typeof window !== 'undefined' && window.汉心题库说明) || {};
let 当前题库名 = (页面数据 && 页面数据.题库名) || '';
// 页面刷新后如果记着的是某个题库，就接着练那一套
if (当前题库名 && 题库数据[当前题库名] && !(页面数据.根队列 && 页面数据.根队列.length)) {
        根队列 = 题库数据[当前题库名];
}


window.addEventListener('beforeunload', saveData);
window.addEventListener('pagehide', saveData);

function saveData() {
        // 更新页面数据对象
        // 学过的字根也要一起存，不然每刷新一次「学习阶段」就从头再来一遍，答案一直亮着
        页面数据 = { 根队列, 答对总分数, 学过的字根, 题库名: 当前题库名 };
        // 保存更新后的页面数据到本地存储
        localStorage.setItem(存储键, JSON.stringify(页面数据));

}




function 更新总分数的值() {
        document.getElementById('总分数').innerText = 答对总分数.toFixed(0);  // 将总分数更新到页面上


}

更新总分数的值();

// 定义一个函数来重置答对总分数
function 重置答对总分数() {
        答对总分数 = 0;
}

// 点击「切换练习内容」的链接时把这一轮总分清零
// 原来挂的是全站所有 <a>：点页脚、点“更多版本”、点规则视频都会把攒的分一起清掉，已收窄到真正切组的链接
document.querySelectorAll('.link0, .link1, .link2, .link3, .link5, .link6, .link7, .linkGuize, .linkZhuyi, .linkChengzi').forEach(link => {
        link.addEventListener('click', function (event) {
                重置答对总分数();


                document.getElementById('总分数').innerText = 答对总分数.toFixed(0);
        });
});





// 超链接 样式更新---
let 链接列表 = document.querySelectorAll("[class*='link']");

链接列表.forEach(链接 => {
        // 「表上全字根」入口按钮的粗细交给 CSS 管，这里别用内联样式盖掉
        if (链接.classList.contains('lp-choice--key')) return;

        链接.addEventListener('click', function () {
                链接列表.forEach(链接 => {
                        if (链接.classList.contains('lp-choice--key')) return;
                        链接.style.fontWeight = 'normal';
                });

                this.style.fontWeight = 'bold';

                localStorage.setItem('加粗链接索引', Array.from(链接列表).indexOf(this));
        });
});

if (localStorage.getItem('加粗链接索引') !== null) {
        let 加粗链接索引 = parseInt(localStorage.getItem('加粗链接索引'));
        if (链接列表[加粗链接索引] && !链接列表[加粗链接索引].classList.contains('lp-choice--key')) {
                链接列表[加粗链接索引].style.fontWeight = 'bold';
        } else {
                console.log('加粗链接索引对应的链接不存在');
        }
} else {
        console.log('加粗链接索引未设置或为null');
}

// ---超链接 样式更新


// 下载统计错误次数---
function 保存错误统计数据() {
        let 排序后的错误统计 = Object.entries(错误统计).sort((a, b) => b[1] - a[1]); // 对错误统计数据按照尾部数字从大到小进行排序
        let 错误统计文本 = "";
        for (let [key, value] of 排序后的错误统计) {
                错误统计文本 += `${key}: ${value}\n`;
        }
        let blob = new Blob([错误统计文本], { type: "text/plain" });
        let url = URL.createObjectURL(blob);
        let 下载链接 = document.createElement("a");
        下载链接.href = url;
        下载链接.download = "错误次数统计.txt";
        下载链接.click();
}
document.getElementById("保存按钮").addEventListener("click", 保存错误统计数据);      // 调用保存错误统计数据函数的按钮点击事件

// ---下载统计错误次数

// 音效功能---

var 音效开关 = false;
let 启用按钮音效状态 = false; // 这个状态，需要和按钮状态一致   <div class="toggle-button active" onclick="切换音效()">  关着状态  active对应 false

function 切换音效() {
        音效开关 = !音效开关;
        启用按钮音效状态 = !启用按钮音效状态;
        const toggleButton = document.querySelectorAll('.toggle-button')[1]; // 选择第二个按钮
        toggleButton.classList.toggle('active', !启用按钮音效状态);
}
function 正确声() {
        if (音效开关) {
                var audio正确 = new Audio('正确.mp3');
                audio正确.play();

        }
}
function 错误声() {
        if (音效开关) {
                var audio错误 = new Audio('错误.mp3');
                audio错误.play();
        }
}




document.getElementById('打开文件按钮').addEventListener('click', function () {
        const 输入框 = document.createElement('input');
        输入框.type = 'file';
        输入框.accept = '.txt';
        输入框.addEventListener('change', function () {
                const 文件 = 输入框.files[0];
                const 读取器 = new FileReader();
                读取器.onload = function () {
                        const 新字根 = 读取器.result;
                        const 新根队列 = 新字根.split('\n').map(line => line.trim()).filter(line => line !== '');

                        // 换成文件里的队列（次数数组/学过记录一起重置，否则长度对不上）
                        切换队列(新根队列);
                };
                读取器.readAsText(文件);
        });
        输入框.click();


});

//---------------------------------------

let 对应次数队列 = Array(根队列.length).fill(0)
let 当前索引 = 0;

//---------------------------------------



// 非动画效果显示字根
//function 显示当前根() {
//    let 当前根显示 = document.getElementById("当前根显示");
//    当前根显示.innerHTML = 根队列[当前索引].split("\t")[0];
//}

// 动画显示当前字根函数--
// 监听具有class "link2"的链接的点击事件

// 等待文档加载完成
// document.addEventListener('DOMContentLoaded', function () {
//         // 获取class为'link1'的元素
//         var link = document.querySelector('.link1');

//         // 给这个元素添加点击事件监听器
//         link.addEventListener('click', function (event) {
//                 // 阻止链接的默认行为，即不让页面跳转
//                 event.preventDefault();
//                 setTimeout(() => {
//                         // 弹出提示框
//                         alert('电脑端优先，听语音记忆，因为拼音打字以想音为主\n【尽量不要看拼音记】因为会打字的时候想不起来\n语音读的是汉字所以会不准，可以按回车让他再读，或按Ctrl显示文字\n单词法记忆这个练熟了，就可以打字了。\n但是打字会难受,很慢.坚持一个星期就会过去\n或者先不打字,练习后面单个韵母条反,练熟,上手打字就不用想.\n或练习,前500单字,把这些练熟了再打字,就不会有痛苦期.\n手机端,无语音,手机端需刷新保存进度\n[注意],点链接会导致进度丢失');
//                 }, 1000);
//         });
// });

// 开始弹窗
// function showPopup() {
//         setTimeout(() => {
//                 alert('电脑端优先，听语音记忆，因为拼音打字以想音为主\n【尽量不要看拼音记】因为会打字的时候想不起来\n语音读的是汉字所以会不准，可以按回车让他再读，或按Ctrl显示文字\n单词法记忆这个练熟了，就可以打字了。\n但是打字会难受,很慢.坚持一个星期就会过去\n或者先不打字,练习后面单个韵母条反,练熟,上手打字就不用想.\n或练习,前500单字,把这些练熟了再打字,就不会有痛苦期.\n手机端,无语音,手机端需刷新保存进度\n[注意],点链接会导致进度丢失');
//         }, 1000);
// }
// showPopup();


// 超级连接跳转源数据---这里会清空记忆

var link0Element = document.querySelector(".link0");
if (link0Element) {
        link0Element.addEventListener("click", function () {
                切换队列(根队列0);
        });
} else {
        console.log(".link0 元素不存在，无法添加跳转。");
}


var link2Element = document.querySelector(".link1");
if (link2Element) {
        link2Element.addEventListener("click", function () {
                切换队列(根队列1);
        });
} else {
        console.log(".link1 元素不存在，无法添加跳转。");
}


var link2Element = document.querySelector(".link2");
if (link2Element) {
        link2Element.addEventListener("click", function () {
                切换队列(根队列2);
        });
} else {
        console.log(".link 元素不存在，无法添加跳转。");
}

var link2Element = document.querySelector(".link3");
if (link2Element) {
        link2Element.addEventListener("click", function () {
                切换队列(根队列3);
        });
} else {
        console.log(".link 元素不存在，无法添加跳转。");
}
var link2Element = document.querySelector(".link5");
if (link2Element) {
        link2Element.addEventListener("click", function () {
                切换队列(根队列5);
        });
} else {
        console.log(".link 元素不存在，无法添加跳转。");
}
var link2Element = document.querySelector(".link6"); //规则
if (link2Element) {
        link2Element.addEventListener("click", function () {
                切换队列(根队列6);
        });
} else {
        console.log(".link 元素不存在，无法添加跳转。");
}

var link2Element = document.querySelector(".link7"); // 字元
if (link2Element) {
        link2Element.addEventListener("click", function () {
                切换队列(根队列7);
        });
} else {
        console.log(".link 元素不存在，无法添加跳转。");
}
// ---超级连接


let 听写模式共同变量 = "关";

// 链接点击后 状况改变-----
var linkElement = document.querySelector('.link0');
if (linkElement) {
        linkElement.addEventListener('click', function (event) {
                event.preventDefault();

                听写模式 = "关";
                显示当前根();
        });
} else {

        console.log('不存在');
}

document.addEventListener('DOMContentLoaded', function () {
        var link0Element = document.querySelector('.link0');

        if (link0Element) {
                // 页面加载后判断执行,加粗就
                if (link0Element.style.fontWeight === 'bold') {
                        听写模式 = "关";
                        显示当前根();
                }
        } else {
                console.log('.link0 不存在');
        }
});

// -----链接点击后 状况改变

// 链接点击后 状况改变
var linkElement = document.querySelector('.link2');
if (linkElement) {
        linkElement.addEventListener('click', function (event) {
                event.preventDefault();

                听写模式 = "关";
                显示当前根();
        });
} else {

        console.log('.link2 不存在');
}

document.addEventListener('DOMContentLoaded', function () {
        var link0Element = document.querySelector('.link2');

        if (link0Element) {
                // 页面加载后判断执行,加粗就
                if (link0Element.style.fontWeight === 'bold') {
                        听写模式 = "关";
                        显示当前根();
                }
        } else {
                console.log('.link不存在');
        }
});

// 首先尝试获取页面上的目标元素






// 首先尝试获取页面上的目标元素
var linkElement = document.querySelector('.link3');

if (linkElement) {
        linkElement.addEventListener('click', function (event) {
                event.preventDefault();
                if (是手机状态) { // 如果手机模式就..点击后效果
                        听写模式 = "关";
                } else {
                        听写模式 = "关";
                }
                显示当前根();
        });
} else {
        console.log('.link1 不存在');
}

document.addEventListener('DOMContentLoaded', function () {
        var link0Element = document.querySelector('.link3');

        if (link0Element && 是手机状态) {
                // 页面加载后判断执行,加粗就
                if (link0Element.style.fontWeight === 'bold') {
                        听写模式 = "关";
                        显示当前根();
                }
        } else {
                console.log('.link不存在');
        }
});



// 首先尝试获取页面上的目标元素
var linkElement = document.querySelector('.link5');

if (linkElement) {
        linkElement.addEventListener('click', function (event) {
                event.preventDefault();
                if (是手机状态) { // 如果手机模式就..点击后效果
                        听写模式 = "关";
                } else {
                        听写模式 = "关";
                }
                显示当前根();
        });
} else {
        console.log('.link1 不存在');
}

document.addEventListener('DOMContentLoaded', function () {
        var link0Element = document.querySelector('.link5');

        if (link0Element && 是手机状态) {
                // 页面加载后判断执行,加粗就
                if (link0Element.style.fontWeight === 'bold') {
                        听写模式 = "关";
                        显示当前根();
                }
        } else {
                console.log('.link不存在');
        }
});




if (自动模式 === "开") {
        听写模式 = "关";
}
else {
        听写模式 = "关";
        //两个有用，需要这个变量
}






// let 听写模式 = "关";
let 动画标记 = true;
document.getElementById("听写按钮").addEventListener("click", function () {
        // 选学题库没有语音，听写模式开了也只是把题面换成 🐉 却不出声，干脆不响应
        if (当前题库名) return;
        听写模式 = 听写模式 === "关" ? "开" : "关";
        显示当前根();

        // 更新按钮的文本内容
        var 按钮 = document.getElementById("听写按钮");
        按钮.innerText = 听写模式 === "关" ? "已关听写" : "已开听写";
});

// 显示当前根
function 显示当前根() {
        if (!根队列 || !根队列.length) return;
        let 当前根显示 = document.getElementById("当前根显示");
        let 输入框 = document.getElementById("用户输入");
        // 选学题库是一次性测试：做完就停在「做完了」，不回头看第一题
        if (当前题库名 && 当前索引 >= 根队列.length) {
                if (当前根显示) 当前根显示.innerHTML = '✓';
                if (输入框) {
                        输入框.value = "";
                        输入框.disabled = true;
                        输入框.placeholder = "这一套做完了，点上面入口再练一遍";
                }
                更新学习提示();
                return;
        }
        // 切换练习内容（双拼/字根/全表…）时，进度索引可能超出新队列长度，越界就先回到第一题
        if (当前索引 < 0 || 当前索引 >= 根队列.length) {
                当前索引 = 0;
        }
        if (输入框) {
                if (输入框.disabled) 输入框.disabled = false;
                if (输入框.placeholder.indexOf("做完了") >= 0) 输入框.placeholder = "在这里打字母，打对自动下一题";
        }
        // 判断动画标记是否被设置，如果设置则不执行动画
        if (动画标记) {
                当前根显示.classList.remove('slideFromLeftAnimation');
                void 当前根显示.offsetWidth;
                当前根显示.classList.add('slideFromLeftAnimation');
        }
        if (听写模式 === "关") {
                当前根显示.innerHTML = 根队列[当前索引].split("\t")[0];
        } else {
                当前根显示.innerHTML = "🐉";
                // 在这里添加显示弹窗的代码



        }
        更新学习提示();
}


// ===== 学习阶段：先看答案照着打一遍，打对过才隐藏答案进入默写 =====
// 思路参考「字根练习-核心代码」：第一次遇到哪一条，答案就跟着亮出来，
// 打过一次才收起来；答错了但还不熟，就退回学习态再亮一次。
// 跟那份代码不同的地方：我们题库小（三十来条），所以不做间隔重复那一套，
// 一遍扫过去就直接进默写，答对一次就算学会，不会拖。
let 学习提示盒 = null;
// 按住空格（或点一下提示条）偷看的那个题：松手、再点一下、或者换到下一题，就自动失效
let 偷看的项 = null;
let 偷看定时器 = null;
// 选学题库里「刚答错的那一题」，用来把理由留在屏幕上（换题就清）
let 答错的项 = null;

function 偷看答案(开) {
        if (!根队列 || !根队列.length) return;
        // 三套选学题是考试式：不亮答案，答错才讲理由
        if (当前题库名 && 开) return;
        if (偷看定时器) {
                clearTimeout(偷看定时器);
                偷看定时器 = null;
        }
        偷看的项 = 开 ? (根队列[当前索引] || null) : null;
        更新学习提示();
}

function 取字根答案(项) {
        if (!项) return '';
        let 段 = 项.split("\t");
        return (段[1] || '').trim();
}

// 第三段是「为什么这么取」的说明，只有选学题库（规则/注意的字/成字测试）才有
function 取字根说明(项) {
        if (!项) return '';
        let 段 = 项.split("\t");
        return (段.slice(2).join("\t") || '').trim();
}

function 学过次数(项) {
        if (!项 || !学过的字根) return 0;
        return Object.prototype.hasOwnProperty.call(学过的字根, 项) ? 学过的字根[项] : 0;
}

function 已过第一遍的条数() {
        let 数 = 0;
        for (let i = 0; i < 根队列.length; i++) {
                if (学过次数(根队列[i]) > 0) 数++;
        }
        return 数;
}

function 建学习提示盒() {
        if (学习提示盒 && document.body.contains(学习提示盒)) return 学习提示盒;
        let 根显示 = document.getElementById("当前根显示");
        if (!根显示 || !根显示.parentNode) return null;
        // 这一块要单独占一行：容器 .container2 是 flex + wrap，给个 100% 基准它就换行了
        学习提示盒 = document.createElement("div");
        学习提示盒.className = "学习提示";
        学习提示盒.style.cssText = "flex:0 0 100%;width:100%;box-sizing:border-box;" +
                "margin:12px auto 0;display:flex;flex-wrap:wrap;align-items:center;" +
                "justify-content:center;gap:8px 10px;text-align:center;";
        let 参照 = document.getElementById("错误消息二") || 根显示;
        参照.parentNode.insertBefore(学习提示盒, 参照.nextSibling);

        // 手机上没有 Ctrl：点一下提示条也能偷看，点第二下收起
        学习提示盒.addEventListener('click', function () {
                let 项 = 根队列[当前索引];
                if (!项 || 学过次数(项) === 0) return;   // 学习态本来就亮着答案，不用点
                if (偷看的项 === 项) {
                        偷看答案(false);
                } else {
                        偷看答案(true);
                        偷看定时器 = setTimeout(function () { 偷看答案(false); }, 4000);
                }
        });
        return 学习提示盒;
}

function 更新学习提示() {
        let 盒 = 建学习提示盒();
        if (!盒) return;

        let 当前项 = 根队列[当前索引];
        let 答案 = 取字根答案(当前项);
        let 总数 = 根队列.length;

        // ===== 选学题库：考试式，不亮答案。答对进下一题，答错才给理由 =====
        // 这一段要放在「没有当前项就藏起来」之前：整套做完时当前项是空的，但还得显示「做完了」
        if (当前题库名) {
                let 题型 = 题库说明[当前题库名] || '';
                let 题型样式 = "flex:1 0 100%;font-size:16.5px;line-height:1.7;font-weight:600;" +
                        "color:var(--lp-text2,#475569);padding:0 8px;";
                let 理由样式 = "flex:1 0 100%;max-width:560px;margin-top:2px;padding:10px 14px;" +
                        "border-radius:12px;border:1px solid #fecaca;background:#fff5f5;" +
                        "font-size:17px;line-height:1.8;color:var(--lp-text,#0f172a);text-align:left;";
                let 小标样式 = "display:inline-block;padding:3px 10px;border-radius:999px;font-size:12.5px;" +
                        "font-weight:700;line-height:1.8;white-space:nowrap;" +
                        "color:var(--lp-brand,#1d4ed8);background:var(--lp-soft,#eef4ff);" +
                        "border:1px solid var(--lp-line,#dbe5f5);";

                // 整套做完：不再出题，也不绕回第一题
                if (当前索引 >= 总数) {
                        盒.innerHTML = '<span style="' + 小标样式 + '">这一套 ' + 总数 + ' 题做完了</span>'
                                + '<div style="' + 题型样式 + '">想再来一遍，就点上面 ③ 里这一套的入口</div>';
                        盒.style.display = "flex";
                        return;
                }

                let 头部 = '<span style="' + 小标样式 + '">第 ' + (当前索引 + 1) + '/' + 总数 +
                        ' 题 · 答对自动下一题</span>';
                if (题型) 头部 += '<div style="' + 题型样式 + '">' + 题型 + '</div>';
                if (答错的项 === 当前项) {
                        let 说明 = 取字根说明(当前项);
                        // 只给文字理由：字母答案不再显示，不然这题就等于永久给答案了
                        头部 += '<div style="' + 理由样式 + '">'
                                + '<b style="color:#dc2626">答错了</b>'
                                + '<br>' + (说明 || '这道题暂时没有附取码理由。')
                                + '</div>';
                }
                盒.innerHTML = 头部;
                盒.style.display = "flex";
                return;
        }

        // 听写模式本来就是要靠听的，不能把答案亮出来
        if (!当前项 || !答案 || window.听写模式 === "开") {
                盒.style.display = "none";
                盒.innerHTML = "";
                return;
        }

        let 已过 = 已过第一遍的条数();
        let 标签文字;
        let 要显示答案 = false;
        let 偷看中 = 偷看的项 && 偷看的项 === 当前项;

        if (学过次数(当前项) === 0) {
                标签文字 = "第 1 遍 " + 已过 + "/" + 总数 + " · 看答案照着打";
                要显示答案 = true;
        } else if (偷看中) {
                标签文字 = "偷看中 " + 已过 + "/" + 总数 + " · 松开空格（或再点）收起";
                要显示答案 = true;
        } else if (已过 >= 总数) {
                标签文字 = "第一遍过完 " + 已过 + "/" + 总数 + " · 按住空格偷看";
        } else {
                标签文字 = "默写 " + 已过 + "/" + 总数 + " · 按住空格偷看";
        }

        let 可点 = 学过次数(当前项) > 0;   // 默写/偷看态都可以点，点一下看、再点一下收起（手机没有空格）
        let 标签样式 = "display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;" +
                "font-weight:700;line-height:1.8;white-space:nowrap;" +
                "color:var(--lp-brand,#1d4ed8);background:var(--lp-soft,#eef4ff);" +
                "border:1px solid var(--lp-line,#dbe5f5);" +
                (可点 ? "cursor:pointer;user-select:none;" : "");
        // 答案做成「键帽」的样子：一看就知道这是要按的键，而不是又一行说明文字
        let 键帽样式 = "display:inline-flex;align-items:center;justify-content:center;" +
                "min-width:54px;height:52px;padding:0 16px;box-sizing:border-box;" +
                "border-radius:13px;border:1px solid var(--lp-line,#c7d7f5);border-bottom-width:3px;" +
                "background:var(--lp-card,#fff);color:var(--lp-brand,#1d4ed8);" +
                "font-size:26px;font-weight:800;letter-spacing:3px;text-indent:3px;" +
                "box-shadow:0 1px 2px rgba(15,23,42,.06);";
        let 说明样式 = "flex:1 0 100%;font-size:12.5px;line-height:1.75;" +
                "color:var(--lp-text3,#64748b);padding:0 6px;";

        盒.innerHTML = '<span style="' + 标签样式 + '">' + 标签文字 + '</span>'
                + (要显示答案 ? '<span style="' + 键帽样式 + '">' + 答案 + '</span>' : '');
        // 注意：这里要写回 flex，不能写 ""，写 "" 会把上面的 display:flex 一起清掉，布局就散了
        盒.style.display = "flex";
}


// ===== 切换练习内容：换组时把对应次数、当前索引归零 =====
// 原来的写法是每个 link 各写一遍 `根队列 = [...根队列N]`，但没重置 对应次数队列，
// 换组后两个数组长度对不上，后移() 会把次数插到错位置，出现「明明打对了却反复出」。
// 注意：学过的记录不再清空——题库多了以后，一清就会把别的组/别的题库的进度一起抹掉。
function 重置学习状态() {
        对应次数队列 = Array(根队列.length).fill(0);
        当前索引 = 0;
        答错的项 = null;
        偷看的项 = null;
}

function 切换队列(新队列, 题库名) {
        if (!新队列 || !新队列.length) return;
        let 和现在一样 = 新队列.length === 根队列.length &&
                新队列.every(function (项, i) { return 项 === 根队列[i]; });
        根队列 = [...新队列];
        当前题库名 = 题库名 || '';
        // 同一套题再点一次（已经做完、或停在中间），就从头重来一遍
        if (!和现在一样 || (当前题库名 && 当前索引 >= 根队列.length)) 重置学习状态();
        显示当前根();
        显示所有根();
        计算学习进度();
        更新组标签();
}

// 练习区上方那个小标签：平时写「字根组」，换成选学题就写「题库」
function 更新组标签() {
        let 前缀 = document.querySelector('.lp-seg--zg > span');
        if (前缀) 前缀.textContent = 当前题库名 ? '题库' : '字根组';
        // 三套选学题没有语音，也没有音效开关：整套就是「打字—对错—下一题」，开关留着反而多余
        let 开关条 = document.querySelector('.lp-switchbar');
        if (开关条) 开关条.style.display = 当前题库名 ? 'none' : '';
        // 练习区那行提示也跟着换：题库是考试式的，没有「照着打一遍」也没有偷看
        let 提示 = document.querySelector('.lp-train-hint');
        if (提示) {
                if (!提示.getAttribute('data-默认')) 提示.setAttribute('data-默认', 提示.textContent.trim());
                提示.textContent = 当前题库名
                        ? '答对下一题；答错给你一句理由，打对再往下'
                        : 提示.getAttribute('data-默认');
        }
}

// 选学题库：点一下就把练习区换成那一套题
function 换选学题库(名) {
        let 库 = 题库数据[名];
        if (!库 || !库.length) {
                console.warn('没有这个题库：' + 名);
                return;
        }
        切换队列(库, 名);
        saveData();
}

// 三套选学题对应的入口按钮（在 ③ 卡片里）
[['.linkGuize', '规则'], ['.linkZhuyi', '注意的字'], ['.linkChengzi', '成字测试']].forEach(function (对) {
        let 按钮 = document.querySelector(对[0]);
        if (!按钮) return;
        按钮.addEventListener('click', function (event) {
                if (event) event.preventDefault();
                换选学题库(对[1]);
        });
});



document.addEventListener("keydown", function (event) {
        // if (event.altKey && event.key === "Enter") {
        if (event.key === 'Enter') {
                显示当前根();
                读取字根()
        }
});

// 按住空格 = 偷看答案（默写态才有用）；听写模式下空格只是把 🐉 换回字根
// 注意：这里只做「看」，不判题——偷看不扣分、不算答错，看完照样按正常规则判对错
document.addEventListener('keydown', function (event) {
        if (event.code !== 'Space') return;
        // 打开文件那个对话框里的输入框还要能用空格，放过它
        if (event.target && event.target.closest && event.target.closest('#dialog')) return;
        // 空格别去滚页面，也别在答案框里打出一个空格
        event.preventDefault();
        if (window.听写模式 === "开") {
                显示当前根();
        } else {
                偷看答案(true);
                显示当前根();
        }
});

document.addEventListener('keyup', function (event) {
        if (event.code !== 'Space') return;
        if (event.target && event.target.closest && event.target.closest('#dialog')) return;
        偷看答案(false);
});

// 按住空格时切走窗口，keyup 收不到，回来别一直亮着答案
window.addEventListener('blur', function () {
        偷看答案(false);
});

function 切换字根动画状态() {
        动画标记 = !动画标记; // 正确切换动画标记的值
        var 按钮 = document.getElementById('关闭动画');
        if (动画标记) {
                按钮.innerText = '字根动画已开';
        } else {
                按钮.innerText = '字根动画已关';
        }
}


// ---动画显示当前字根函数


// 删除当前字根功能-------
document.addEventListener("keydown", function (event) {
        if (event.key === "-") { // 按下 - 号， 执行删除当前根函数 
                setTimeout(function () {
                        删除当前根();
                        清空操作();
                }, 300); // 0.5秒的延时（500毫秒）延迟 删除 setTimeout 延时函数
        }
});

function 清空操作() {
        document.getElementById("用户输入").value = "";  // 清空文本框内容
}


document.getElementById("删除当前根按钮").addEventListener("click", function () {    // 识别按钮点击事件
        删除当前根();
});



function 删除当前根() {
        根队列.splice(当前索引, 1);  // 从根队列中删除当前根值

        // 1000毫秒 = 1秒
        document.getElementById('错误消息').innerText = '已删除';
        setTimeout(function () {
                document.getElementById('错误消息').innerText = '';
        }, 1000);
        setTimeout(function () {
                显示当前根();
                显示所有根();
        }, 1000);
}
// -------删除当前字根功能






// 快捷键------
document.addEventListener("keydown", function (event) {
        if (event.key === "=") {
                setTimeout(function () {
                        添加当前根();
                        清空操作();
                }, 300); // 0.5秒的延时（500毫秒）延迟 删除 setTimeout 延时函数--添加到特训 快捷键
        }
});

// 利用2键，快速过一遍。对了就删，错了就后移。
document.addEventListener("keydown", function (event) {
        const 用户输入9 = document.getElementById("用户输入").value;
        const 用户输入9去2 = 用户输入9.replace(/2/g, '');
        let 正确答案9 = 根队列[当前索引].split("\t")[1];
        if (event.key === "2") {
                if (用户输入9去2 === 正确答案9) {
                        删除当前根();
                } else {
                        后移到最后();
                        错误显示消失函数("错误,后移");

                }

                setTimeout(function () {

                        清空操作();
                }, 300);
        }
});


document.addEventListener("keydown", function (event) {
        if (event.key === "7") {
                setTimeout(function () {
                        添加一组当前根();
                        清空操作();
                }, 300); // 0.5秒的延时（500毫秒）延迟 删除 setTimeout 延时函数--添加到特训 快捷键
        }
});

document.addEventListener("keydown", function (event) {
        if (event.key === "8") {
                setTimeout(function () {
                        特训程序();
                        清空操作();
                }, 300); // 0.5秒的延时（500毫秒）延迟 删除 setTimeout 延时函数--添加到特训 快捷键
        }
});



document.addEventListener("keydown", function (event) {
        if (event.key === "9") {
                setTimeout(function () {
                        后移到前();
                        清空操作();
                }, 300); // 0.5秒的延时（500毫秒）延迟 删除 setTimeout 延时函数--添加到特训 快捷键
        }
});

document.getElementById("加到特训").addEventListener("click", function () {    // 识别按钮点击事件 --添加到特训-按钮
        添加当前根();
});

// ------快捷键
function 特训清空() {
        // 特训新列表.splice(0, 特训新列表.length);
        特训新列表.length = 0;
        document.getElementById("当前根显示2").innerHTML = 特训新列表;
}

function 添加当前根() {
        // 特训新列表.length = 0;
        特训新列表.push(根队列[当前索引]); // 将当前字根添加到新列表中

        显示当前根();
        显示所有根();

        // 1000毫秒 = 1秒
        document.getElementById('错误消息').innerText = '已添加到特训';
        setTimeout(function () {
                document.getElementById('错误消息').innerText = '';
        }, 1000);
        特训程序();
}


function 添加一组当前根() {
        特训新列表.length = 0;
        特训新列表.push(根队列[当前索引]);
        特训新列表.push(根队列[当前索引 + 1]);
        特训新列表.push(根队列[当前索引 + 2]);
        特训新列表.push(根队列[当前索引 + 3]);// 将当前字根添加到新列表中

        显示当前根();
        显示所有根();

        // 1000毫秒 = 1秒
        document.getElementById('错误消息').innerText = '已添加到特训';
        setTimeout(function () {
                document.getElementById('错误消息').innerText = '';
        }, 1000);
        特训程序();
}


document.getElementById("特训").addEventListener("click", function () {
        // 在这里放置要执行的代码
        // 更新根队列

        显示当前根();
        显示所有根();
});







var 特训新列表 = [];

function 移除输入探测器() {
        let 输入元素 = document.getElementById("用户输入特训");

        if (输入元素._用户输入监听器) {
                输入元素.removeEventListener('input', 输入元素._用户输入监听器);
        }
}

function 添加输入探测器(处理函数) {
        let 输入元素 = document.getElementById("用户输入特训");

        移除输入探测器();

        输入元素.addEventListener('input', 处理函数);

        输入元素._用户输入监听器 = 处理函数;
}

function 特训程序() {
        // 从特训新列表中随机选择一个值
        let 随机索引 = Math.floor(Math.random() * 特训新列表.length);
        let 选中项 = 特训新列表[随机索引];
        let 分割结果 = 选中项.split("\t");


        // 显示这个值的第一部分
        let 显示元素 = document.getElementById("当前根显示2");
        显示元素.innerText = ''; // 先清空文本
        显示元素.classList.remove('slide-in-from-left'); // 移除动画类以确保动画能再次触发

        requestAnimationFrame(() => {
                显示元素.classList.add('slide-in-from-left');
                显示元素.innerText = 分割结果;
                显示元素.style.color = 'green';
        });

        // 清空用户输入
        setTimeout(function () {
                document.getElementById("用户输入特训").value = "";
        }, 200);

        // 添加输入事件监听器，确保在此之前移除旧的监听器
        添加输入探测器(function (event) {
                let 用户输入 = event.target.value;


                if (用户输入.endsWith(" ")) {
                        用户输入 = 用户输入.trim(); // 去除尾部空格符以进行准确比较

                        if (用户输入 === 分割结果[1]) {

                                特训程序();
                        } else {

                                document.getElementById("用户输入特训").value = "";
                        }
                }
        });
}



function 特训去重() {
        特训新列表 = [...new Set(特训新列表)];
        document.getElementById("result").innerText = 特训新列表;
}

function 显示确认框() {
        var result = confirm("要去重吗？点确定,不需要点取消!");
        if (result) {
                特训去重();
        }
}


function 下载特训() {
        var element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(特训新列表.join('\n')));
        element.setAttribute('download', '特训加入的列表.txt');

        element.style.display = 'none';
        document.body.appendChild(element);

        element.click();

        document.body.removeChild(element);
}
// -------添加当前字根功能




function 显示所有根() {
        let 所有根显示 = document.getElementById("所有根显示");
        所有根显示.innerHTML = "";
        根队列.forEach((项目, 索引) => {
                let 根 = 项目.split("\t")[1];
                let 字 = 项目.split("\t")[0];
                let div = document.createElement("div");
                div.className = "队列项";
                div.innerText = (索引 + 1) + ": " + 字 + "=" + 根;
                所有根显示.appendChild(div);
        });
}


function 后移(移动距离) {
        移动距离 = Math.min(移动距离, 根队列.length - 1)// 最多只能后移 队列长度-1
        let tmp
        tmp = 根队列[当前索引]
        根队列.splice(当前索引, 1) // 删最前面
        根队列.splice(当前索引 + 移动距离, 0, tmp) // 插入

        tmp = 对应次数队列[当前索引]
        对应次数队列.splice(当前索引, 1) // 删最前面
        对应次数队列.splice(当前索引 + 移动距离, 0, tmp) // 插入
}



// var 答对总分数 = 0; 这个上面加到缓存里了
// 自动显示答案模块 -------------------------------------
document.addEventListener("DOMContentLoaded", function () {
        const 按钮 = document.getElementById("toggleButton");
        按钮.click();
});

const 按钮 = document.getElementById("toggleButton");
按钮.addEventListener("click", function () {
        if (自动模块开关 === "开") {
                自动模块开关 = "关";
                按钮.innerText = '自显模式-已关';
        } else {
                自动模块开关 = "开";
                按钮.innerText = '自显模式-已开';
        }
        console.log("自动模块开关变为：" + 自动模块开关);
});




let 自动模块开关 = "开";
if (自动模块开关 === "开") {
        function 自动显示答案(根队列, 当前索引) {

                let 已学过字根的次数 = 获取已学过的次数(根队列, 当前索引, 学过的字根);
                //信息传递到页面
                let 学过否 = 有没有学过结果;
                console.log("自动显示答案,学过否", 学过否);


                if (已学过字根的次数 < 3 && 显示答对的计数 <= 位数) { // 显示答案小于5,就显示答案，且没有多次学过的。
                        显示正确消失功能函数(根队列[当前索引].split("\t")[1]);

                        console.log("自动模式,多次学习,根据一个计数器,计数器,在主程序里,++.自动----显示4个题目和答案");

                } else { // 显示n个答案后，就不显示，并启动复习记数。if (显示答对的计数 > 3)
                        console.log("启动复习,等待计数++");
                        等待计数++;

                };

                if (学过否 === 0) {
                        显示正确消失功能函数(根队列[当前索引].split("\t")[1]);
                        console.log("自动模式,这个没有学过,所以一定要显示答案");
                };


                // 只要没学过，就一定会显示答案

                // 总体就是，显示4个答案，如果过了。就不显示，并启动复习 记数。因为不显示答案，就默认进入复习了。因为字根会后移。
                // return 自动显示答案29;


        }

        function 等待后显示(根队列, 当前索引) {

                // let 自动显示答案3 = 根队列[当前索引].split("\t")[1];

                let 学过否 = 有没有学过结果;
                console.log("等待后显示,学过否", 学过否);


                if (学过否 === 0) {
                        显示正确消失功能函数(根队列[当前索引].split("\t")[1]);
                        console.log("复习模式---这个没有学过,所以一定要显示答案");
                        // return 自动显示答案3;

                } else {



                        错误消息二.innerText = "";
                        // 错误消息三.innerText = "";
                        // 复习模式
                };


                if (等待计数 > 位数) {
                        等待计数 = 0;
                        显示答对的计数 = 0;
                        console.log("等待中的复习完成4个了,等待计数变成0,显示答对的计数也变0,好让自动显示启动.");

                };
                // 等待计数，如果跑到4 以后，就复位 两个记数。好让，显示答案函数从新运行。



        }




        let 有没有学过结果;
        function 有没有学过(当前字根判断) {

                if (学过的字根.hasOwnProperty(当前字根判断)) {
                        有没有学过结果 = 1;
                        console.log("运行有没有学过函数,判断学过了");

                } else {
                        有没有学过结果 = 0;
                };
                // console.log("当前字根判断-----------", 当前字根判断);
                console.log("判断是不是学过了", 有没有学过结果); // 在函数返回之前打印结果
                return 有没有学过结果; // 根据字根是否学过返回1或0
        }



        var autoHide = true;
        function 显示正确消失功能函数(correctAnswer2) {
                // 答案改由「学习提示」区统一显示（第一遍才亮，打过一次就收起来），
                // 这里不再往 错误消息二 里塞 ",答案"，免得同一个答案出现两遍
                错误消息二.innerText = "";
        }

        // function 显示正确消失功能函数错误消息三(correctAnswer2) {
        //         错误消息三.innerText = "," + correctAnswer2;
        //         setTimeout(function () {
        //                 if (autoHide) {
        //                         错误消息三.innerText = "";
        //                 }
        //         }, 150000);

        // }





        // 自动显示答案(根队列, 当前索引);
        // 等待后显示(根队列, 当前索引);

} else {


}
// -------------------------------------自动显示答案模块 

if (自动模块开关 === "开") {
        位数 = 3;
} else {
        位数 = 4;
        // 两种模式初步后移位置
}

let 显示答对的计数 = 0;
let 等待计数 = 0;



let 错误统计 = {};
var 答对分数 = 0;
let 学习开关 = "关";
let 学习次数 = 0;
let 连续学习次数 = 0;

// 学过记录：{ "字根整行": 打对过几次 }，跟着页面数据一起存（见 saveData）
let 学过的字根 = (页面数据 && 页面数据.学过的字根) || {};

错误显示消失函数('加载进度...');

let 判断答案长度的值; 

function 检查答案() {
        // 整套题已经做完，输入框里再敲字也不判题，也不会因为 index 越界而报错
        if (!根队列 || !根队列[当前索引]) return;
        if (自动模式 === "开") {
                用户输入 = document.getElementById("用户输入").value;  // 自动模式启用这个，let -
        } else {
                用户输入 = document.getElementById("用户输入").value.trim();  // 如果用空格提交需要启用这个 .value.trim(); 
        }
        let 正确答案 = 根队列[当前索引].split("\t")[1];
        // let 正确解释 = 根队列[当前索引].split("\t")[3];
        判断答案长度的值 = 根队列[当前索引].split("\t")[1].length; // 更新全局变量的值-自动提交判断答案的长度
        // 判断答案长度的值 = 正确答案.length;
        let 根队列整个 = 根队列[当前索引 + 1];
        console.log("判断答案长度的值----11------", 判断答案长度的值);


        let 错误消息 = document.getElementById("错误消息");
        console.log("正确答案----11------", 正确答案);
        console.log("根队列整个222----------", 根队列整个);
        // let 错题 = 错误消息.innerText.substring(0, 2);

   


        if (用户输入 === 正确答案) {
           
                判断答案长度的值 = 正确答案.length;
                // 原写法取「下一个位置」的答案长度：队列只剩一条时会直接报错，
                // 而且后移之后下一题并不是 index+1，长度常对不上，自动提交就会提前/滞后，已改成实时取当前题

                // 显示答对的计数复位();

                setTimeout(function () {
                        document.getElementById("用户输入").value = "";
                }, 200);
                错误消息.innerText = "";

                对应次数队列[当前索引] += 1;

                // ---自动模块
                if (自动模块开关 === "开") {
                        显示答对的计数++;
                        有没有学过(根队列整个);

                        console.log("显示答对的计数++;", 显示答对的计数);
                };
                // ---自动模块

                // 学过的字根 回答对，就加到里面---

                if (学过的字根.hasOwnProperty(根队列[当前索引])) {
                        学过的字根[根队列[当前索引]] += 1;
                        console.log("对了加入.", JSON.stringify(学过的字根));
                } else {
                        学过的字根[根队列[当前索引]] = 1;
                        console.log("对了加入.", JSON.stringify(学过的字根));

                };
                // ---学过的字根 加到里面



                // 三套选学题是单遍测试：答对就往后走一题，不把题塞回队列，永远不回头重复
                if (当前题库名) {
                        当前索引 = Math.min(当前索引 + 1, 根队列.length);
                } else {
                        计算并执行后移(对应次数队列, 当前索引);
                }

                // ---自动模块
                if (自动模块开关 === "开") {

                        setTimeout(function () {
                                自动显示答案(根队列, 当前索引);
                                等待后显示(根队列, 当前索引);
                                console.log("自动显示答案.等待后显示");
                                // 显示正确消失功能函数("字根在里面",当前索引);
                                // 显示正确消失功能函数("字根在里面",根队列整个);
                                // if (学过的字根.hasOwnProperty(根队列整个)) { 
                                // 显示正确消失功能函数(根队列整个);
                                // }
                                // else {
                                //         显示正确消失功能函数(根队列[当前索引].split("\t")[1]);
                                // };


                        }, 200);

                };
                // ---自动模块
                // 下一个有没有学过(根队列整个下一个);
                正确声();



                答对分数++;
                夸奖函数(答对分数);


                显示当前根();
                显示所有根();


                执行连击加分函数一显示加分效果();


                if (学习开关 === "关") {
                        连续学习次数 = 0;
                        console.log("输入后连续学习次数" + 连续学习次数);
                };






                // console.log("有没有学过,拿的数值,到里面判断.", 根队列整个);




                学习开关 = "关";
                // ---默认都需要关着
                计算学习进度();



        } else {


                var 用户输入二 = 用户输入.replace(/\s+/g, ''); // 过滤一下 空字符，不算字符。
                if (用户输入二 === "") {
                        学习开关 = "开";
                        学习次数 += 1;
                        连续学习次数 += 1;
                        console.log("错误后连续学习次数" + 连续学习次数);
                        console.log("检查答案错误学习次数：" + 学习次数);

                } else {
                        答对分数 = 0;
                        学习开关 = "关";
                        学习次数 = 0;
                        连续学习次数 = 0;
                        console.log("错误后连续学习次数" + 连续学习次数);
                        console.log("检查答案错误学习次数：" + 学习次数);



                }

                对应次数队列[当前索引] = 0;

                // 答错但还没练熟（只打对过 1 次）→ 退回学习态，答案再亮一遍，重新来
                // 选学题库没有学习态，答错只是讲理由，别把已经答对过的记录删掉
                if (!当前题库名 && 根队列[当前索引] && 学过次数(根队列[当前索引]) === 1) {
                        delete 学过的字根[根队列[当前索引]];
                }

                setTimeout(function () {
                        document.getElementById("用户输入").value = "";
                }, 200);
                // 错误消息.innerText = " " + 正确答案;
                // 将正确答案显示在页面上的那行红字：选学题库改由「答错理由」那块统一说
                错误声();
                if (当前题库名) {
                        答错的项 = 根队列[当前索引];
                } else {
                        错误显示消失函数(正确答案);
                }
                更新学习提示();

                // 显示正确消失功能函数错误消息三(正确解释)
                执行学过减分一显示学过减分效果();


                // 将错误的字根和错误次数记录到错误统计对象中---
                if (错误统计.hasOwnProperty(根队列[当前索引])) {
                        错误统计[根队列[当前索引]] += 1;
                } else {
                        错误统计[根队列[当前索引]] = 1;
                }
                // ---将错误的字根和错误次数记录到错误统计对象中





                计算学习进度();

        }
}

显示当前根();
显示所有根();
计算学习进度();
更新组标签();
// 页面加载时把光标放进输入框，但不许浏览器把页面滚到输入框那里
// （学习页顶部有学习路径，一进来就跳到底部会让人找不到该学什么）
document.getElementById("用户输入").focus({ preventScroll: true });

// 点练习卡片里的任何地方（字根、提示、空白）都把光标送进答题框，不用非要去点那个小输入框；
// 点卡片外面则取消焦点，手机顺手把键盘收起来，桌面也不会光标黏着不放。
document.addEventListener('click', function (event) {
        let 输入 = document.getElementById("用户输入");
        if (!输入) return;
        let 目标 = event.target;
        if (!目标 || 目标.nodeType !== 1) return;

        // 练习区域 = 当前装着练习区的那张卡片；老页面没有 .lp-step 就退到练习区容器
        let 区 = 输入.closest('.lp-step') || 输入.closest('.lp-train') ||
                输入.closest('.container2') || 输入.parentElement;

        if (区 && 区.contains(目标)) {
                if (document.activeElement !== 输入) 输入.focus({ preventScroll: true });
        } else if (document.activeElement === 输入) {
                输入.blur();
        }
});


function 计算并执行后移(对应次数队列, 当前索引) {
        // 根据对应次数队列和当前索引计算后移距离
        if (对应次数队列[当前索引] > 3) {
                后移(对应次数队列[当前索引] * 100);
        } else if (对应次数队列[当前索引] === 3) {
                后移(对应次数队列[当前索引] * 7);
        } else {
                后移(对应次数队列[当前索引] * (位数 - 1));
                // 这里初始后移位置
        }
}



// 重置display属性使元素可见
// 根据需要调整为 'inline', 'inline-block' 等
// 移除动画类以重置动画，然后再次添加
// 强制浏览器重绘，确保动画类被正确移除
// 重新添加动画类以重新开始动画
// function 显示加分() {
//         let 加分元素 = document.getElementById('加分值');        
//         加分元素.style.display = 'block';         
//         加分元素.classList.remove('动画效果');       
//         void 加分元素.offsetWidth;       
//         加分元素.classList.add('动画效果');
// }


//-----------------------------

// 控制变量，决定是否允许播放音效
var 允许播放 = true;

var 上次播放时间二 = 0;

function 播放鼓掌1() {
        if (当前题库名) return; // 选学题库是纯测试，不鼓掌
        var 当前时间 = new Date().getTime();
        if (!允许播放 || 当前时间 - 上次播放时间二 < 600000) return;
        // if (!允许播放) return;
        var audio = new Audio('鼓掌哦哦.mp3');
        audio.play();
        上次播放时间二 = 当前时间;
}

// 定义一个全局变量来存储上一次播放的时间戳，初始值为0
var 上次播放时间 = 0;

function 播放鼓掌2() {
        if (当前题库名) return; // 同上
        var 当前时间 = new Date().getTime();
        if (!允许播放 || 当前时间 - 上次播放时间 < 120000) return;
        var audio = new Audio('纯鼓掌.mp3');
        audio.play();
        上次播放时间 = 当前时间;
}


function 切换播放状态() {
        允许播放 = !允许播放;
        var 按钮 = document.getElementById('播放控制按钮');
        if (允许播放) {
                按钮.innerText = '关闭鼓掌';
        } else {
                按钮.innerText = '启用鼓掌';
        }
}



// --------------------

function 消失夸奖() {
        setTimeout(function () {
                var element = document.getElementById('单分数');
                if (element) { // 确保找到了元素
                        element.style.color = 'white';
                }
        }, 800);
}



// 判断当前根显示的内容是否在学过的字根中
// 当前根显示数据.innerHTML = 根队列[当前索引];
// if (学过的字根.hasOwnProperty(当前根显示数据.innerHTML)) {

//         已经学过的次数 = 学过的字根[当前根显示数据.innerHTML];
// } else {
//         已经学过的次数 = 0;
// }
function 获取已错误的次数(根队列, 当前索引, 错误统计) {
        // 获取当前根显示的内容
        let 当前根 = 根队列[当前索引];
        let 已错误的次数 = 0;
        // 判断当前根显示的内容是否在学过的字根中
        if (错误统计.hasOwnProperty(当前根)) {
                // 如果在，获取已学过的次数
                已错误的次数 = 错误统计[当前根];
        }

        return 已错误的次数;
}


function 获取已学过的次数(根队列, 当前索引, 学过的字根) {
        // 索引匹配

        let 当前根 = 根队列[当前索引];
        let 已学过的次数 = 0;
        // 判断当前根显示的内容是否在学过的字根中
        if (学过的字根.hasOwnProperty(当前根)) {
                // 如果在，获取已学过的次数
                已学过的次数 = 学过的字根[当前根];
        }

        return 已学过的次数;
}


function 学过减分() {
        let 加分值三 = 0;
        let 已学过的次 = 获取已学过的次数(根队列, 当前索引, 学过的字根);
        let 已错的次数 = 获取已错误的次数(根队列, 当前索引, 错误统计);
        console.log("已错的次数---" + 已错的次数);

        if (已学过的次 > 5 && 已学过的次 < 11) {
                加分值三 = 已错的次数 * 1;
                答对总分数 -= 加分值三;



        }
        else if (已学过的次 > 10 && 已学过的次 < 21) {
                加分值三 = 已错的次数 * 2;
                答对总分数 -= 加分值三;


        }
        else if (已学过的次 > 20 && 已学过的次 < 31) {
                加分值三 = 已错的次数 * 3;
                答对总分数 -= 加分值三;

        }

        else if (已学过的次 > 30 && 已学过的次 < 51) {
                加分值三 = 已错的次数 * 5;
                答对总分数 -= 加分值三;


        }
        else if (已学过的次 > 50) {
                加分值三 = 已错的次数 * 10;

                答对总分数 -= 加分值三;
        }

        return { 答对总分数, 加分值三 };
}

function 执行学过减分一显示学过减分效果() {
        let 结果 = 学过减分(); // 调用函数并获取返回值

        // 没分可减就别飘一个「－0」出来（选学题库经常是 0 分状态，飘出来只在添乱）
        if (!结果.加分值三) {
                document.getElementById('总分数').innerText = 结果.答对总分数.toFixed(0);
                return;
        }

        let 加分元素 = document.getElementById('加分值'); // 更新页面元素并添加动画效果
        加分元素.innerHTML = '<span class="加分样式">' + "－" + 结果.加分值三 + '</span>';
        加分元素.classList.add('动画效果');
        加分元素.style.display = ''; // 确保加分元素是可见的

        加分元素.addEventListener('animationend', function () {  // 动画结束后隐藏元素
                加分元素.style.display = 'none';
        });

        // 更新总分数显示
        // document.getElementById('总分数').innerText = 结果.答对总分数; // 更新总分数显示
        document.getElementById('总分数').innerText = 结果.答对总分数.toFixed(0);
}



function 执行连击加分函数一显示加分效果() {
        let 结果 = 连击加分函数(); // 调用函数并获取返回值

        let 加分元素 = document.getElementById('加分值'); // 更新页面元素并添加动画效果
        加分元素.innerHTML = '<span class="加分样式">+' + 结果.加分值 + '</span>';
        加分元素.classList.add('动画效果');
        加分元素.style.display = ''; // 确保加分元素是可见的

        加分元素.addEventListener('animationend', function () {  // 动画结束后隐藏元素
                加分元素.style.display = 'none';
        });
        document.getElementById('总分数').innerText = 结果.答对总分数.toFixed(0);

}

function 连击加分函数() {
        let 已学过的次数 = 获取已学过的次数(根队列, 当前索引, 学过的字根);
        let 加分值 = 0;
        console.log("已学过的次数" + 已学过的次数);


        if (学习开关 === "开") {
                if (连续学习次数 > 4 || 已学过的次数 > 3) {  // 连续学习4以上减分，或，以学过，还学，也减分。
                        if (答对分数 < 3) {
                                答对总分数 -= 答对分数 * 1;
                                加分值 -= 答对分数 * 1;
                        }
                        else if (答对分数 >= 3 && 答对分数 < 10) {
                                答对总分数 -= 答对分数 * 2 * 0.2;
                                加分值 -= 答对分数 * 2 * 0.2;
                        }
                        else if (答对分数 >= 10 && 答对分数 < 20) {
                                答对总分数 -= 答对分数 * 5 * 0.5;
                                加分值 -= 答对分数 * 5 * 0.5;
                        }
                        else if (答对分数 >= 20 && 答对分数 < 30) {
                                答对总分数 -= 答对分数 * 10 * 0.7;
                                加分值 -= 答对分数 * 10 * 0.7;
                        }
                        else if (答对分数 >= 30 && 答对分数 < 50) {
                                答对总分数 -= 答对分数 * 15 * 0.9;
                                加分值 -= 答对分数 * 15 * 0.9;
                        }
                        else if (答对分数 >= 50 && 答对分数 < 1000000) {
                                答对总分数 -= 答对分数 * 20 * 1.2;
                                加分值 -= 答对分数 * 20 * 1.2;

                        }


                        答对分数 = 0;

                        学习次数 = 0;

                } else {
                        答对总分数 += 1;
                        加分值 = 1;

                }

        }
        // 连击加分
        else if (答对分数 < 3) {
                答对总分数 += 答对分数;
                加分值 = 答对分数 * 1;
        }
        else if (答对分数 >= 3 && 答对分数 < 10) {
                答对总分数 += 答对分数 * 2;
                加分值 = 答对分数 * 2;
        }
        else if (答对分数 >= 10 && 答对分数 < 20) {
                答对总分数 += 答对分数 * 5;
                加分值 = 答对分数 * 5;
        }
        else if (答对分数 >= 20 && 答对分数 < 30) {
                答对总分数 += 答对分数 * 10;
                加分值 = 答对分数 * 10;
        }
        else if (答对分数 >= 30 && 答对分数 < 50) {
                答对总分数 += 答对分数 * 15;
                加分值 = 答对分数 * 15;
        }
        else if (答对分数 >= 50 && 答对分数 < 1000000) {
                答对总分数 += 答对分数 * 20;
                加分值 = 答对分数 * 20;
        }
        return { 答对总分数, 加分值 };
}


function 夸奖函数(答对分数) {
        // document.getElementById('单分数').innerText = 答对分数;  // 将单分数更新到页面上
        // 选学题库只夸一句，不说「鼓掌」「去更多功能里关」——这套题本来就没声音
        if (当前题库名) {
                let 词 = 答对分数 < 4 ? "加油" : 答对分数 < 7 ? "真棒" : 答对分数 < 10 ? "厉害" : "太棒了";
                let 单分数 = document.getElementById('单分数');
                if (单分数) { 单分数.innerText = 词; 单分数.style.color = "black"; }
                消失夸奖();
                return;
        }
        if (答对分数 < 4) {
                document.getElementById('单分数').innerText = "加油";
                document.getElementById('单分数').style.color = "black";

                消失夸奖();

        }
        else if (答对分数 < 7) {
                document.getElementById('单分数').innerText = "真棒";
                document.getElementById('单分数').style.color = "red";
                消失夸奖();
        }
        else if (答对分数 < 10) {
                document.getElementById('单分数').innerText = "厉害";
                document.getElementById('单分数').style.color = "black";
                消失夸奖();
        }
        else if (答对分数 < 15) {
                document.getElementById('单分数').innerText = "太棒了,鼓掌!(更多功能可关闭鼓掌)";
                document.getElementById('单分数').style.color = "red";
                播放鼓掌2();


        }
        else if (答对分数 < 20) {
                document.getElementById('单分数').innerText = "你已经超神了,太棒了";
                document.getElementById('单分数').style.color = "red";

        }
        else if (答对分数 < 30) {
                document.getElementById('单分数').innerText = "你已经无敌了,你超过大多数人记忆力了,加油";
                document.getElementById('单分数').style.color = "green";
                播放鼓掌1();

        }
}





// 显示错误信息，函数，1秒后消失答案消失
var autoHide = true;


function 错误显示消失函数(correctAnswer) {
        // let 根队列数组 = 根队列[当前索引].split('\t');
        // let 第四列 = 根队列数组.length > 3 ? 根队列数组[3] : " ";

        // 使用innerHTML替代innerText，并为第四列的文本设置黑色字体
        错误消息.innerHTML = correctAnswer ;

        setTimeout(function () {
                if (autoHide) {
                        错误消息.innerText = ""; // 这里保留innerText，因为我们只是清空内容
                }
        }, 1000);
}

function 切换答案消失状态() {
        autoHide = !autoHide;
        var 按钮 = document.getElementById('关闭按钮');
        if (autoHide) {
                按钮.innerText = '答案消失已开';
        } else {
                按钮.innerText = '答案消失已关';
        }
}


// 语音模块-------------------------

let 启用语音 = true;


function 切换语音() {
        启用语音 = !启用语音;
        const toggleButton = document.querySelector('.toggle-button');
        toggleButton.classList.toggle('active', !启用语音);
}

function 读取字根() {
        // 三套选学题是纯文字测试，不朗读（它们的第三段是理由文字，念出来等于念答案）
        if (当前题库名) return;
        if (启用语音) { // 只有在启用语音状态下才读取字根
                let 当前字根 = 根队列[当前索引].split("\t")[2];

                // 创建一个新的SpeechSynthesisUtterance对象
                const utterance = new SpeechSynthesisUtterance(当前字根);
                utterance.lang = 'zh-CN';

                // 使用浏览器内置的语音合成引擎来播放语音
                speechSynthesis.speak(utterance);
        }
}
// 自动语音朗读---移到下面了
// 空格语音---移到下面了
// -------------------------语音模块----

// 自动语音朗读---



if (自动模式 === "开") {


        // 自动提交---------------------------检查答案--也要启用自动代码

        document.addEventListener("DOMContentLoaded", function () {

                更新正确答案();
        });
        document.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function () {
                        更新正确答案();
                });
        });
        window.addEventListener('beforeunload', function (event) {
                更新正确答案();
        });
        function 更新正确答案() {
                if (!根队列[当前索引]) { 判断答案长度的值 = 1; return; }
                正确答案 = 根队列[当前索引].split("\t")[1];
                判断答案长度的值 = 正确答案.length;
        }
        // 更新答案长度



        document.addEventListener('input', function (event) {
                if (!根队列[当前索引]) return;
                let 当前答案长度 = 取字根答案(根队列[当前索引]).length || 1;
                if (event.target.value.length >= 当前答案长度) {
                        读取字根();
                }
        });

        document.getElementById("用户输入").addEventListener("input", function (event) {
                if (!根队列[当前索引]) return;
                let 输入内容 = event.target.value.trim(); // 去除首尾空格
                // 答案长度每一题都可能不一样（有的 1 位、有的 2 位），所以这里每次都按当前题现算，
                // 不用 判断答案长度的值 那个「预判下一题」的缓存值
                let 当前答案长度 = 取字根答案(根队列[当前索引]).length || 1;

                if (输入内容 === "") {
                        // 退格把输入框清空，是正常的改错动作，不该算答错
                        return;
                }
                if (输入内容.length >= 当前答案长度) {
                        检查答案();
                } //自动获取答案长度并自动判断
        });
}

else {
        // ----------------自动提交

        // 空格提交----------------------------语音模块----检查答案--也要启用空格代码

        let 空格计数器 = 0;
        document.addEventListener('keydown', function (event) {
                if (启用语音 && event.code === 'Space') {
                        空格计数器++;
                        读取字根();
                }
        });


        document.getElementById("用户输入").addEventListener("input", function (event) {
                let 输入内容 = event.target.value;
                if (输入内容.includes(" ")) {
                        检查答案();
                        document.getElementById("用户输入").value = "";
                }
        });
        document.getElementById("用户输入").addEventListener("keydown", function (event) {
                if (event.keyCode === 32) {
                        event.preventDefault();
                        检查答案();
                } else if (event.keyCode === 13) {
                        event.preventDefault();
                        document.getElementById("用户输入").value = "";
                }
        });

        // ----------------------空格提交

}


// 打乱字根顺序
function shuffleList() {
        var currentIndex = 根队列.length, temporaryValue, randomIndex;
        while (0 !== currentIndex) {
                randomIndex = Math.floor(Math.random() * currentIndex);
                currentIndex -= 1;
                temporaryValue = 根队列[currentIndex];
                根队列[currentIndex] = 根队列[randomIndex];
                根队列[randomIndex] = temporaryValue;
        }
        // 打乱后位置全变了，次数数组要跟着重置；原来这里还在循环里调 检查答案()，
        // 等于每交换一次就替你交一次空答案、扣一次分，已去掉
        对应次数队列 = Array(根队列.length).fill(0);
        当前索引 = 0;
        显示当前根();
        显示所有根();

        var output = document.getElementById("output");
        output.innerHTML = 根队列.join("<br>");
}


// 刷新页面

document.getElementById('refreshButton').addEventListener('click', function () {
        location.reload();
        // 弹出信息
        alert('进度已保存');
});


// if (根队列 !== 根队列0) {
//         const links = document.querySelectorAll('a');
//         links.forEach(link => {
//                 link.classList.remove('bold');

//         });
//         错误显示消失函数('加载进度...');
// }



// 后移到最后函数
function 后移到最后() {
        if (根队列.length > 1) {
                let firstElement = 根队列.shift();
                根队列.push(firstElement);
                console.log("移动后的根队列：", 根队列);
                显示当前根();
                显示所有根();
                setTimeout(function () {
                        document.getElementById("用户输入").value = "";
                }, 200);
        } else {
                console.log("根队列中只有一个元素，无需移动。");
                setTimeout(function () {
                        document.getElementById("用户输入").value = "";
                }, 200);
        }
}

function 后移到前() {
        if (根队列.length > 1) {
                let lastElement = 根队列.pop(); // 移除并获取数组的最后一个元素
                根队列.unshift(lastElement); // 将获取的元素插入到数组的开头
                console.log("移动后的根队列：", 根队列);
                显示当前根();
                显示所有根();
                setTimeout(function () {
                        document.getElementById("用户输入").value = "";
                }, 200);
        } else {
                console.log("根队列中只有一个元素，无需移动。");
                setTimeout(function () {
                        document.getElementById("用户输入").value = "";
                }, 200);
        }
}


document.addEventListener('keydown', function (event) {
        if (event.key === '0') {
                后移到最后();
        }
});




// 竞赛模式 ------------
let 计时器 = null;
// 定义一个变量来跟踪竞赛模式是否激活
let 竞赛模式激活 = false;

document.getElementById('竞赛模式').onclick = function () {
        用户输入 = 1;
        检查答案() ;
        竞赛模式激活 = !竞赛模式激活;
        if (竞赛模式激活) {
                // 隐藏包含所有字根的<details>元素
                document.querySelector('.所有根').style.display = 'none';
                // 显示码表并开始计时
                const 时间Div = document.getElementById('时间');
                时间Div.style.display = 'block'; // 显示码表   
                答对总分数 = 0;

                let 总秒数 = 0;

                // 创建一个新的计时器
                if (计时器 !== null) {
                        clearInterval(计时器);
                }
                计时器 = setInterval(function () {
                        总秒数++;
                        let 小时 = Math.floor(总秒数 / 3600);
                        let 分钟 = Math.floor((总秒数 - (小时 * 3600)) / 60);
                        let 秒数 = 总秒数 - (小时 * 3600) - (分钟 * 60);

                        // 格式化时间显示为 "时:分:秒"
                        时间Div.innerHTML = `${"竞赛模式-时间：".concat(小时.toString().padStart(2, '0')).concat(":").concat(分钟.toString().padStart(2, '0')).concat(":").concat(秒数.toString().padStart(2, '0'))}`;
                }, 1000);
        } else {
                // 如果取消了竞赛模式

                // 显示之前隐藏的<details>元素
                document.querySelector('.所有根').style.display = 'block';

                // 隐藏码表
                const 时间Div = document.getElementById('时间');
                时间Div.style.display = 'none';

                // 停止计时器
                if (计时器 !== null) {
                        clearInterval(计时器);
                        计时器 = null;
                }
        }
};
// ------------竞赛模式 



// document.getElementById('学习进度').innerText = 还有多少条未学.toFixed(0);

function 计算学习进度() {
        // 只数「当前这一组」里学过的，不能拿整个学过表去减：题库有好几套，会算出负数
        let 学过条数 = 根队列.filter(项 => 学过次数(项) > 0).length;
        let 原有队列长度 = 根队列.length;
        let 还有多少条未学 = 原有队列长度 - 学过条数;

        let 学习进度描述 = "学习进度:还有 " + (还有多少条未学.toFixed(0)) + " 条未学，共有 " + 原有队列长度 + " 条";
        document.getElementById('学习进度').innerText = 学习进度描述;
}

// 使用示例



var userAgent = navigator.userAgent || navigator.vendor || window.opera;
var 是手机状态 = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
// 手机默认,无听写模式
if (自动模式 === "开" && 是手机状态) {
        听写模式 = "关";
        显示当前根();
}


function showDialog() {
        var dialog = document.getElementById("dialog");
        dialog.style.display = "block";
    }
    
    function 自定义位数() {
        var inputNumber = document.getElementById("inputNumber").value;
        var parsedNumber = parseInt(inputNumber);
        
        if (!isNaN(parsedNumber)) {
            位数 = parsedNumber;
            var dialog = document.getElementById("dialog");
            dialog.style.display = "none";
     
        } else {
            alert("请输入一个有效的数字");
        }
    }
    



function 切换按钮文字(element) {
  var 按钮 = document.getElementById("按钮");
  按钮.innerHTML = element.innerHTML;
}
function 切换按钮文字2(element) {
        var 按钮 = document.getElementById("按钮2");
        按钮.innerHTML = element.innerHTML;
      }


