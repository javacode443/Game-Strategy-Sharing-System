// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
    follow,
    faceMatch,
    session,
    rubbish,
    baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    baseURL:'',
    sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

    youximingcheng:"",
        youxifenleiList:"${column.customize}".split(','),
        youxifenleiIndex:null,
    youxitupian:"",
        youxipingtaiList:"PC,游戏机,移动设备,其他".split(','),
        youxipingtaiIndex:null,
    youxibeijing:"",
    shipin:"",
    jiaosebanyan:"",
    jiaosejieshao:"",
    faburiqi:"请选择日期",
    yonghuzhanghao:"",
    yonghuxingming:"",
storeupnum: '0',
jiqiaogonglve:"",
},

    // 监听 yiwanjiage 字段的变化
    watch: {

    },
/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
    if(!this.data.userid){
        let nowTable = wx.getStorageSync("nowTable");
        const res = await session(nowTable)
        getApp().globalData.userInfo=res.data
    }
    let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
    this.setData({
        refid:id,
        baseURL
    })
//人脸识别
const youxifenleires = await option('youxifenlei/youxifenlei')
        youxifenleires.data.unshift('请选择游戏分类')
this.setData({
        youxifenleiList: youxifenleires.data
})
this.setData({
        youxipingtaiList:  "PC,游戏机,移动设备,其他".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='youximingcheng'){
this.setData({
  'ruleForm.youximingcheng' : obj[o],
})
ro.youximingcheng = true;
continue;
}
if(o=='youxifenlei'){
this.setData({
  'ruleForm.youxifenlei' : obj[o],
})
ro.youxifenlei = true;
continue;
}
if(o=='youxitupian'){
this.setData({
  youxitupianPath :baseURL+ obj[o].split(",")[0],
})
ro.youxitupian = true;
continue;
}
if(o=='youxipingtai'){
this.setData({
  'ruleForm.youxipingtai' : obj[o],
})
ro.youxipingtai = true;
continue;
}
if(o=='youxibeijing'){
this.setData({
  'ruleForm.youxibeijing' : obj[o],
})
ro.youxibeijing = true;
continue;
}
if(o=='shipin'){
this.setData({
  'ruleForm.shipin' : obj[o],
})
ro.shipin = true;
continue;
}
if(o=='jiaosebanyan'){
this.setData({
  'ruleForm.jiaosebanyan' : obj[o],
})
ro.jiaosebanyan = true;
continue;
}
if(o=='jiaosejieshao'){
this.setData({
  'ruleForm.jiaosejieshao' : obj[o],
})
ro.jiaosejieshao = true;
continue;
}
if(o=='jiqiaogonglve'){
this.setData({
  'ruleForm.jiqiaogonglve' : obj[o],
})
ro.jiqiaogonglve = true;
continue;
}
if(o=='liuchengfenxi'){
this.setData({
  'ruleForm.liuchengfenxi' : obj[o],
})
ro.liuchengfenxi = true;
continue;
}
if(o=='guanjiandiantishi'){
this.setData({
  'ruleForm.guanjiandiantishi' : obj[o],
})
ro.guanjiandiantishi = true;
continue;
}
if(o=='faburiqi'){
this.setData({
  'ruleForm.faburiqi' : obj[o],
})
ro.faburiqi = true;
continue;
}
if(o=='yonghuzhanghao'){
this.setData({
  'ruleForm.yonghuzhanghao' : obj[o],
})
ro.yonghuzhanghao = true;
continue;
}
if(o=='yonghuxingming'){
this.setData({
  'ruleForm.yonghuxingming' : obj[o],
})
ro.yonghuxingming = true;
continue;
}
if(o=='thumbsupnum'){
this.setData({
  'ruleForm.thumbsupnum' : obj[o],
})
ro.thumbsupnum = true;
continue;
}
if(o=='crazilynum'){
this.setData({
  'ruleForm.crazilynum' : obj[o],
})
ro.crazilynum = true;
continue;
}
if(o=='storeupnum'){
this.setData({
  'ruleForm.storeupnum' : obj[o],
})
ro.storeupnum = true;
continue;
}
}
  let  statusColumnName=wx.getStorageSync('statusColumnName');
    statusColumnName=statusColumnName.replace('[',"").replace(']',"");
    this.setData({
        ro,
        cross:options?.cross,
        statusColumnName
    })
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
        youxifenleires.data.map((item, index) => {
        if (item == data.youxifenlei) {
            this.setData({
                    youxifenleiIndex: index,
                    youxifenlei: item
            })
        }else if (this.data.youxifenleiList.length == 1) {
            this.setData({
                    youxifenleiIndex: 0,
                    youxifenlei: v
            })
        }
    })


const  def_4= null  ;
    this.data.youxipingtaiList.map((v, index) => {
        if (v == data.youxipingtai|| (v == def_4 && def_4 !=null)) {
            this.setData({
                    youxipingtaiIndex: index,
                    youxipingtai: v
            })
        }else if (this.data.youxipingtaiList.length == 1) {
            this.setData({
                    youxipingtaiIndex: 0,
                    youxipingtai: v,
                    youxipingtaiList:[def_4]
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     youximingcheng: data.youximingcheng,
        youxitupian:data?.youxitupian?.split(',')[0],
        youxitupianPath:baseURL+data?.youxitupian?.split(',')[0],
     youxibeijing: data.youxibeijing,
     shipin: data.shipin,
     jiaosebanyan: data.jiaosebanyan,
     jiaosejieshao: data.jiaosejieshao,
     jiqiaogonglve: data.jiqiaogonglve,
     liuchengfenxi: data.liuchengfenxi,
     guanjiandiantishi: data.guanjiandiantishi,
     faburiqi: data.faburiqi,
     yonghuzhanghao: data.yonghuzhanghao,
     yonghuxingming: data.yonghuxingming,
        thumbsupnum: '0',

        crazilynum: '0',

        storeupnum: '0',


});
//ss读取
let c = this.data
this.setData({
});

}else {
    this.setData({
    })
}



// ss读取
let sessionReadArr=[]
    let yonghuzhanghao= getApp().globalData.userInfo.yonghuzhanghao
    ro.yonghuzhanghao=true
    this.setData({
            yonghuzhanghao,
    })
    sessionReadArr.push('yonghuzhanghao')
    let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
    ro.yonghuxingming=true
    this.setData({
            yonghuxingming,
    })
    sessionReadArr.push('yonghuxingming')

this.setData({
cross:options?.cross,
ro,
id,
 sessionReadArr

})




},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {












this.setData({
        faburiqi:utils.getCurrentDate("yMD")
})





},





















async youxifenleiChange(e) {
    const selectedIndex = e.detail.value;
    let  youxifenlei=this.data.youxifenleiList[selectedIndex]
    this.setData({
            youxifenleiIndex: selectedIndex,
            youxifenlei
    });},








uploadyouxitupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            youxitupianPath: tempFilePaths[0]
    })
    let _this = this;
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        youxitupian: 'file/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},








async youxipingtaiChange(e) {
    const selectedIndex = e.detail.value;
    let  youxipingtai=this.data.youxipingtaiList[selectedIndex]
    this.setData({
            youxipingtaiIndex: selectedIndex,
            youxipingtai
    });},
















uploadshipin() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            shipinPath: tempFilePaths[0]
    })
    let _this = this;
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        shipin: 'file/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},
























jiqiaogonglveInput(e) {
this.setData({
        jiqiaogonglve: e.detail.value // 每次输入变化时更新文本框的值
});
},

























faburiqiChange(e) {
this.setData({
    faburiqi: e.detail.value
})
},














































async submit() {
    let that = this
    var query = wx.createSelectorQuery();
    // 在 Page 中的某个方法中调用

    query.select('#jiqiaogonglve').boundingClientRect();
    query.exec(function (res) {
        //res就是 所有标签为v1的元素的信息 的数组
        that.setData({
        jiqiaogonglve: res[0].dataset.info
        })
    })












if(this.data.faburiqi=="请选择发布日期"){
this.setData({
        faburiqi:""
})

}






    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    youximingcheng: this.data. youximingcheng,
    youxifenlei: this.data. youxifenlei,
        youxitupian:this.data.youxitupian?.replace(regex, ""),
    youxipingtai: this.data. youxipingtai,
    youxibeijing: this.data. youxibeijing,
    shipin: this.data. shipin,
    jiaosebanyan: this.data. jiaosebanyan,
    jiaosejieshao: this.data. jiaosejieshao,
        liuchengfenxi: getApp().globalData.editorContent,
        guanjiandiantishi: getApp().globalData.editorContent,
    yonghuzhanghao: this.data. yonghuzhanghao,
    yonghuxingming: this.data. yonghuxingming,
    storeupnum: this.data. storeupnum,
    jiqiaogonglve:this.data. jiqiaogonglve,
}
const detailId= getApp().globalData.detailId
const tableName= `youxigonglve`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr




    if(this.data.youxifenleiList[this.data.youxifenleiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `游戏分类不能为空`,
        })
        return
    }








    if(this.data.youxipingtaiList[this.data.youxipingtaiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `游戏平台不能为空`,
        })
        return
    }




























   let liuchengfenxi=  getApp().globalData.editorContent
    ruleForm['liuchengfenxi']=getApp().globalData.editorContent
    if(liuchengfenxi==='' ){
        wx.showToast({
            icon: "none",
            title: `流程分析不能为空`,
        })
        return
    }




   let guanjiandiantishi=  getApp().globalData.editorContent
    ruleForm['guanjiandiantishi']=getApp().globalData.editorContent
    if(guanjiandiantishi==='' ){
        wx.showToast({
            icon: "none",
            title: `关键点提示不能为空`,
        })
        return
    }



























    //更新跨表属性
    var crossuserid;
    var crossrefid;
    var crossoptnum;

    if(this.data.cross) {
        wx.setStorageSync('crossCleanType', true);
        var statusColumnName = wx.getStorageSync('statusColumnName');
        if (statusColumnName != '') {
                obj2 = wx.getStorageSync('crossObj');
            if (!statusColumnName.startsWith("[")) {
                for (var o in obj2) {
                    if (o == statusColumnName) {
                        obj2[o] = statusColumnValue;
                    }

                }
                var table = wx.getStorageSync('crossTable');
                 await update(table, obj2)
            } else {

                crossuserid =getApp().globalData.userInfo.id
                crossrefid =  this.data.id
                crossoptnum = wx.getStorageSync('statusColumnName');
                crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
                            }
        }
    }
    this.data.cross ? (crossrefid = this.data.id, crossuserid = getApp().globalData.userInfo.id) : ""

        if(crossrefid && crossuserid) {
            ruleForm['crossuserid'] = getApp().globalData.userInfo.id
            ruleForm['crossrefid'] =this.data.id

            this.setData({
                ruleForm
            })
            let params = {
                page: 1,
                limit: 10,
                crossuserid: crossuserid,
                crossrefid: crossrefid,
            }
                        const tips = wx.getStorageSync('tips')
            let corssRes = await list(`youxigonglve`, params)
            crossoptnum = wx.getStorageSync('statusColumnName');
            crossoptnum = crossoptnum.match(/\d+/g);
            if (corssRes.data.total >= parseInt(crossoptnum)) {
                wx.showToast({
                    icon: "none",
                    title: tips,
                })
                                wx.removeStorageSync('crossCleanType');
                return ;
            }
            else {


//跨表计算

















if (ruleForm.id) {
await update(`youxigonglve`, ruleForm)
}
else {
await add(`youxigonglve`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`youxigonglve`, ruleForm)
}
else {
await add(`youxigonglve`, ruleForm)
            }
        }
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})

            const preId = getApp().globalData.detailId
            let res = await detail(table, preId)
            getApp().globalData.detailList = res.data
            wx.navigateBack({
                delta: 1,
                complete: () => {
                    // 触发事件通知，传递需要更新的数据
                    const pages = getCurrentPages();
                    if (pages.length >= 1) {
                        const prePage = pages[pages.length - 1];
                        prePage.onLoad(); //
                    }
                }
            })













 },

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})