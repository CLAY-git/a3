/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */
 
/**
 * 构建标签打印工具方法，动态加载。
 * 
 * @author TonyTan
 * @version 1.0, 2015-01-24
 */

JxLabPrint = {};
LodopToZPLConverter = {};
(function(){

Ext.apply(JxLabPrint, {
	
	PRELODOP: null,
	
	//约定1mm = 3.779527px ; 1in = 2.54cm = 25.4mm = 72pt = 96px 
	PN: 3.779527,
	
	selected_device : null,
		
	//显示预览界面
	showPreView: function(codes) {
		//加载插件对象
		if (typeof getLodop == 'undefined') {
			JxUtil.loadJS('/report/html/LodopFuncs.js', true);
		}
		
		LODOP = getLodop();
		if (!LODOP) {
			alert('没有安装打印插件，安装完成后需要重新登录系统，插件才能生效！');
			return;
		}
		
		JxUtil.eval(codes);
		LODOP.SET_SHOW_MODE("HIDE_PAPER_BOARD",true);//隐藏走纸板
		LODOP.PREVIEW();
		LODOP = null;
	},
	
	/**
	* 直接打印条码标签（不显示预览）
	**/
	printBarCode:function(codes) {
		var rfidType = Jxstar.systemVar.fyj__rfidprint__model;//RFID打印机品牌【1|2|3】1：优博讯 2：致明兴 3: 斑马
		if (rfidType == '3' && codes.indexOf('SEND_PRINT_RAWDATA') >= 0) {//斑马
			var me = this;
			if (me.selected_device == null) {
				//加载斑马打印机的工具js
				JxUtil.loadJS('/public/layout/ux/BrowserPrint-3.0.216.min.js', true);
				//获取默认打印机
				BrowserPrint.getDefaultDevice("printer", function(device) {
					console.log('获取打印机成功');
					me.selected_device = device;
				}, function(error){
					alert('获取打印机异常');
					//alert(error);
				})
			}
			setTimeout (function () {
				me.lodopToZplPrint(codes);
			}, 500);
		} else {
			//加载插件对象
			if (typeof getLodop == 'undefined') {
				JxUtil.loadJS('/report/html/LodopFuncs.js', true);
			}
			
			LODOP = getLodop();
			if (!LODOP) {
				alert('没有安装打印插件，安装完成后需要重新登录系统，插件才能生效！');
				return;
			}
			
			JxUtil.eval(codes);
			var printerName = Jxstar.systemVar.labprint__printer__name||'';
			if (printerName.length > 0) {
			   LODOP.SET_PRINTER_INDEX (printerName);
			}
			LODOP.PRINT();
		}
	},
	
	/**
	* private 构建所有标签打印的代码
	* datas -- 选择的记录对象，格式如：[{field1:'', field2:'', field3:''},{...}]
	* config -- 模板设计信息，格式如：{model_index, model_name, width, height, colnum, design_set}
	* dataPage --当前批次
	* pagenum -- 每批次的标签数量
	**/
	buildCodes_page: function(datas, config, dataPage, dataNum) {
			var me = this;
		var width = parseFloat(config.lab_width);
		var height = parseFloat(config.lab_height);
		var colnum = parseInt(config.colnum||1);
		var coljx = parseFloat(config.coljx||0);
		var top = parseFloat(config.lab_top||0);
		var left = parseFloat(config.lab_left||0);
		var is_write_rfid = config.is_write_rfid;//是否写入rfid
		
		var desjs = config.design_set;
		var rfidType = Jxstar.systemVar.fyj__rfidprint__model;//RFID打印机品牌【1|2|3】1：优博讯 2：致明兴 3: 斑马
		//取页面初始化代码
		var codes = 'LODOP.PRINT_INITA("'+top+'mm","'+left+'mm","'+(width*colnum)+'mm","'+height+'mm","'+config.model_name+'");\r\n';
		var colindx = 0, offset = 0;//如果有多列(也称为‘多排’)，则输出整行数据后再输出下一行数据
		for (var i = 0; i < dataNum; i++) {
		    var k = dataPage*dataNum+i;
			if (k >= datas.length) {
			  break;
			}
			//添加rfid写入指令
			if (is_write_rfid == '1') {
				Ext.iterate(datas[k], function(key, item){
					if (key.indexOf('__fyj_sn_code') >= 0 || key == 'fyj_sn_code') {
						if(rfidType == '1'){
							//优博讯
							codes += 'LODOP.SEND_PRINT_RAWDATA(String.fromCharCode(27,112,1,128,128)+"UHF WRITE H,2,12,E,\\"' + item + '\\"\\r\\n");\r\n';
						}else if(rfidType == '2'){
							//致明兴
							var taskName = config.model_name + '_wwRFID_012' + item;//任务名_wwRFID_012[rfid编码]
							codes = 'LODOP.PRINT_INITA("'+top+'mm","'+left+'mm","'+(width*colnum)+'mm","'+height+'mm","'+taskName+'");\r\n';
						}else if(rfidType == '3'){
							//斑马
							codes += 'LODOP.SEND_PRINT_RAWDATA("^RFW,H,,,A^FD' + item + '^FS");\r\n';
						}						
					}
					
				});
			}
			codes += me.labPage(datas[k], desjs, offset);
			
			if (colindx == colnum-1) {//新起一页
				offset = 0;
				colindx = 0;
				codes += 'LODOP.NewPage();\r\n';
			} else {//设置下次填充第几列
				colindx++;
				offset = colindx*(width+coljx)*me.PN;//约定1mm = 3.779527px
			}
			
		}
		
		//设置打印纸张大小，保证预览效果
		codes += 'LODOP.SET_PRINT_PAGESIZE(1,"'+(width*colnum)+'mm","'+height+'mm","CreateCustomPage");\r\n';
		//console.log(codes)
		return codes;
	},
	
	/**
	* private 构建所有标签打印的代码
	* datas -- 选择的记录对象，格式如：[{field1:'', field2:'', field3:''},{...}]
	* config -- 模板设计信息，格式如：{model_index, model_name, width, height, colnum, design_set}
	**/
	buildCodes: function(datas, config) {
		var me = this;
		var width = parseFloat(config.lab_width);
		var height = parseFloat(config.lab_height);
		var colnum = parseInt(config.colnum||1);
		var coljx = parseFloat(config.coljx||0);
		var top = parseFloat(config.lab_top||0);
		var left = parseFloat(config.lab_left||0);
		var is_write_rfid = config.is_write_rfid;//是否写入rfid
		
		var desjs = config.design_set;
		
		//取页面初始化代码
		var codes = 'LODOP.PRINT_INITA("'+top+'mm","'+left+'mm","'+(width*colnum)+'mm","'+height+'mm","'+config.model_name+'");\r\n';
		
		var colindx = 0, offset = 0;//如果有多列(也称为‘多排’)，则输出整行数据后再输出下一行数据
		//for (var i = 0; i < datas.length; i++) {
		//改成一次取多只预览100条数据(2017-2-22)
		var pageNum = 100;
		if (datas.length < 100) {
		    pageNum = datas.length;
		}
		var rfidType = Jxstar.systemVar.labprint__rfid__type;//rfid打印类型(U-优博讯,Z-致明兴,B-斑马)
		for (var i = 0; i < pageNum; i++) {
			//添加rfid写入指令
			if (is_write_rfid == '1') {
				Ext.iterate(datas[i], function(key, item){
					if (key.indexOf('__fyj_sn_code') >= 0 || key == 'fyj_sn_code') {
						if (rfidType == 'U') {//优博讯
							codes += 'LODOP.SEND_PRINT_RAWDATA(String.fromCharCode(27,112,1,128,128)+"UHF WRITE H,2,12,E,\\"' + item + '\\"\\r\\n");\r\n';
						} else if (rfidType == 'Z') {//致明兴
							var taskName = config.model_name + '_wwRFID_012' + item;//任务名_wwRFID_012[rfid编码]
							codes = 'LODOP.PRINT_INITA("'+top+'mm","'+left+'mm","'+(width*colnum)+'mm","'+height+'mm","'+taskName+'");\r\n';
						}
					}
				});
			}
			codes += me.labPage(datas[i], desjs, offset);
			
			if (colindx == colnum-1) {//新起一页
				offset = 0;
				colindx = 0;
				codes += 'LODOP.NewPage();\r\n';
			} else {//设置下次填充第几列
				colindx++;
				offset = colindx*(width+coljx)*me.PN;//约定1mm = 3.779527px
			}
		}
		
		//设置打印纸张大小，保证预览效果
		codes += 'LODOP.SET_PRINT_PAGESIZE(1,"'+(width*colnum)+'mm","'+height+'mm","CreateCustomPage");\r\n';
		return codes;
	},

	/**
	* private 构建一个打印页，需要解析打印js中的字段值，如果有偏移量，则需要调整X的值
	*         注意：如果字段值中有,，则解析时会出现问题
	* data -- 一条记录值，格式如：{field1:'', field2:'', field3:''}
	* desjs -- 模板设计信息，是LODOP脚本
	* offset -- 如果是N排，则是向右的偏移量
	**/
	labPage: function(data, desjs, offset) {
		var me = this;
		var ajs = desjs.split(/\r\n?|\n/);
		var codes = '';
		data.lab_print_date = JxDefault.getToday();
		//第一行是：LODOP.PRINT_INITA(0,0,"80.8mm","40mm","标准标签打印");不要了，在外部处理好
		//一般代码格式如：LODOP.ADD_PRINT_TEXTA("[mat_code]",104,95,103,22,"[mat_code]");
		//需要解析的代码有：ADD_PRINT_TEXT、ADD_PRINT_BARCODE、ADD_PRINT_IMAGE
		//先判断是否有[]格式的参数，如果有则说明是字段名
		for (var i = 1; i < ajs.length; i++) {//第一行是页面初始化，不需要
			var code = ajs[i];
			var re = /"\[[^\]]+\]"/;
			if (code.search(re) >= 0) {//[^]]+
				var str = code.match(re)[0];
				//alert(str);
				//根据字段名取值
				var field = str.substr(2, str.length-4);
				var value = '';
				
				Ext.iterate(data, function(key, item){
					if (key.indexOf('__' + field) >= 0 || key == field) {
						item = Ext.isDate(item) ? item.dateFormat('Y-m-d') : item;
						value = item;
						return false;
					}
				});
				
				//替换字段值，找最后一个,，取最后一段用值替换
				var lix = code.lastIndexOf(',');
				code = code.substring(0, lix) + ',"' + value + '");';
			}
			//处理X偏移量，解析参数
			if (typeof offset == 'number' && offset > 0) {
				code = me.parseOffset(code, offset);
			}
			
			codes += code + "\r\n";
		}
		return codes;
	},
	
	//解析单行代码中的LEFT值
	parseOffset: function(code, offset) {
		if (code.indexOf('LODOP.ADD_PRINT_') < 0) return code;
		
		//处理X偏移量，解析参数；匹配URL中会报错
		//var params = code.match(/\([\S]+\)/)[0];
		var params = code.split('(')[1].split(')')[0];
		//重新构建代码
		code = code.split('(')[0] + '(';
		var nn = 0;//记录数字变量个数
		//var pp = params.substring(1, params.length-1).split(',');
		var pp = params.split(',');
		for (var j = 0; j < pp.length; j++) {
			var left = parseFloat(pp[j]);
			if (!isNaN(left)) {
				nn++;
				if (code.indexOf('LODOP.ADD_PRINT_SHAPE') >= 0) {//线,图形
					//第2个数字变量就是left参数，要增加偏移量
					if (nn == 3) pp[j] = left+offset;
				} else {//普通文本框
					//第2个数字变量就是left参数，要增加偏移量
					if (nn == 2) pp[j] = left+offset;
				}
			} 
			code += pp[j];
			if (j < pp.length-1) code += ',';
		}
		code += ');';
		return code;
	},
	
	/**
	* private 构建一个预览页，考虑多排效果
	* desjs -- 模板设计信息，是LODOP脚本
	* param = {
	* 	colnum -- 几排
	* 	width -- 每页宽度，mm
	* 	height -- 每页高度，mm
	* 	title -- 打印标题
	* 	coljx -- 水平间隙
	* 	top -- 上边距，mm
	* 	left -- 左边距，mm
	* }
	**/
	preCodes: function(desjs, param) {
		var width = parseFloat(param.lab_width);
		var height = parseFloat(param.lab_height);
		var colnum = parseInt(param.colnum||1);
		var coljx = parseFloat(param.coljx||0);
		var top = parseFloat(param.lab_top||0);
		var left = parseFloat(param.lab_left||0);
		
		var me = this;
		var onepage = function(desjs, offset) {
			var ajs = desjs.split('\r\n');
			var codes = '';
			for (var i = 1; i < ajs.length; i++) {
				//处理X偏移量，解析参数
				var code = ajs[i];
				if (offset > 0) {
					code = me.parseOffset(code, offset);
				}
				codes += code + "\r\n";
			}
			return codes;
		};

		//取页面初始化代码
		var codes = 'LODOP.PRINT_INITA("'+top+'mm","'+left+'mm","'+(width*colnum)+'mm","'+height+'mm","'+param.title+'");\r\n';
		for (var i = 0; i < colnum; i++) {
			var offset = i*(width+coljx)*me.PN;
			codes += onepage(desjs, offset);
		}
		//设置打印纸张大小，保证预览效果
		codes += 'LODOP.SET_PRINT_PAGESIZE(1,"'+(width*colnum)+'mm","'+height+'mm","CreateCustomPage");\r\n';
		return codes;
	},
	/**
	* lodop指令转斑马zpl指令进行打印
	**/
	lodopToZplPrint: function(codes) {
		var getNum = function (str) {
			return str.replace(/\"/g, "");
		}
		var getStr = function (str) {
			return str.replace(/\"/g, "");
		}
		var dpi = Jxstar.systemVar.labprint__rfid__zebra__dpi;//斑马rfid打印机打印点数设置
		// 1. 创建转换器实例
		LodopToZPLConverter.init(dpi);
		
		// 2. lodop指令拆解转zpl指令
		var arr = codes.split(";");
		for (var j = 0; j < arr.length; j++) {
			var str = arr[j].trim();
			if (str.indexOf("LODOP.PRINT_INITA") != -1) {
				var newStr = str.substring(18, str.length - 1);//"0mm","0mm","80.01mm","70.01mm","aaa"
				var sp = newStr.split(",");
				var pagewidth = getNum(sp[2]);//宽度
				var pageHeight = getNum(sp[3]);//高度
				var taskName = getStr(sp[4]);//任务名
				//设置任务名
				LodopToZPLConverter.printInit(taskName);
				//设置纸张大小
				LodopToZPLConverter.setPrintPageSize(1, pagewidth, pageHeight);
			}else if (str.indexOf("LODOP.ADD_PRINT_SHAPE") != -1) {
				var newStr = str.substring(22, str.length - 1);//4,"10.05mm","5.03mm","31.75mm","0.5mm",1,1,"#000000"
				var sp = newStr.split(",");
				var top = getNum(sp[1]);//上边距
				var left = getNum(sp[2]);//左边距
				var width = parseFloat(getNum(sp[3]));//宽度
				var height = parseFloat(getNum(sp[4]));//高度
				var across_len = 0;//横线长度
				var vertical_len = 0;//竖线长度
				var thickness = 0;//厚度
				if (width > height) {
					across_len = getNum(sp[3]);
					thickness = getNum(sp[4]);
				} else {
					vertical_len = getNum(sp[4]);
					thickness = getNum(sp[3]);
				}
				//添加线条
				LodopToZPLConverter.addPrintShape(top, left, across_len, vertical_len, thickness);
			}else if (str.indexOf("LODOP.ADD_PRINT_RECT") != -1) {
				var newStr = str.substring(21, str.length - 1);//"1.06mm","1.32mm","0.26mm","38.36mm",0,1
				var sp = newStr.split(",");
				var top = getNum(sp[0]);//上边距
				var left = getNum(sp[1]);//左边距
				var width = parseFloat(getNum(sp[2]));//宽度
				var height = parseFloat(getNum(sp[3]));//高度
				var across_len = 0;//横线长度
				var vertical_len = 0;//竖线长度
				var thickness = 0;//厚度
				if (width > height) {
					across_len = getNum(sp[2]);
					thickness = getNum(sp[3]);
				} else {
					vertical_len = getNum(sp[3]);
					thickness = getNum(sp[2]);
				}
				//添加线条
				LodopToZPLConverter.addPrintShape(top, left, across_len, vertical_len, thickness);
			}else if (str.indexOf("LODOP.ADD_PRINT_TEXT(") != -1) {
				var newStr = str.substring(21, str.length - 1);//"11.38mm","3.18mm","37.57mm","11.11mm","物料名称"
				var sp = newStr.split(",");
				var top = getNum(sp[0]);//上边距
				var left = getNum(sp[1]);//左边距
				var width = getNum(sp[2]);//宽度
				var height = getNum(sp[3]);//高度
				var content = getStr(sp[4]);//文字
				var fontSize = "8";
				var bold = "0";
				var underline = "0";
				var italic = "0";
				var styles = {};
				for (var k = j + 1; k < arr.length; k++) {
					var setStr = arr[k].trim();//查询是否有字体设置
					if (setStr.indexOf("LODOP.SET_PRINT_STYLEA") != -1) {
						var set = setStr.substring(23, setStr.length - 1);//0,"FontSize",24
						var info = set.split(",");
						if (set.indexOf("FontSize") != -1) {
							fontSize = info[2];
							continue;
						}else if (set.indexOf("Bold") != -1) {
							bold = "1";
							//styles.bold = true;
							continue;
						} else if (set.indexOf("Underline") != -1) {
							underline = "1";
							continue;
						}else if (set.indexOf("Angle") != -1) {
							italic = "1";
							continue;
						}
					}else {
						break;
					}
				}
				//添加文字内容
				LodopToZPLConverter.addPrintText(top, left, width, height, content, styles);
			}else if (str.indexOf("LODOP.ADD_PRINT_TEXTA(") != -1) {
				var newStr = str.substring(22, str.length - 1);//("[customer]","2.65mm","2.12mm","61.12mm","7.14mm","广州市同和强制隔离戒毒所"
				var sp = newStr.split(",");
				var top = getNum(sp[1]);//上边距
				var left = getNum(sp[2]);//左边距
				var width = getNum(sp[3]);//宽度
				var height = getNum(sp[4]);//高度
				var content = getStr(sp[5]);//文字
				var fontSize = "8";
				var bold = "0";
				var underline = "0";
				var italic = "0";
				var styles = {};
				for (var k = j + 1; k < arr.length; k++) {
					var setStr = arr[k].trim();//查询是否有字体设置
					if (setStr.indexOf("LODOP.SET_PRINT_STYLEA") != -1) {
						var set = setStr.substring(23, setStr.length - 1);//0,"FontSize",24
						var info = set.split(",");
						if (set.indexOf("FontSize") != -1) {
							fontSize = info[2];
							continue;
						}else if (set.indexOf("Bold") != -1) {
							bold = "1";
							//styles.bold = true;
							continue;
						} else if (set.indexOf("Underline") != -1) {
							underline = "1";
							continue;
						}else if (set.indexOf("Angle") != -1) {
							italic = "1";
							continue;
						}
					}else {
						break;
					}
				}
				//添加文字内容
				LodopToZPLConverter.addPrintText(top, left, width, height, content, styles);
			} else if (str.indexOf("LODOP.ADD_PRINT_BARCODE(") != -1) {
				var newStr = str.substring(24, str.length - 1);//"30.69mm","5.56mm","39.69mm","15.88mm","128A","123456789012"
				var sp = newStr.split(",");
				var top = getNum(sp[0]);//上边距
				var left = getNum(sp[1]);//左边距
				var width = getNum(sp[2]);//宽度
				var height = getNum(sp[3]);//高度
				var code_type = getStr(sp[4]);//条码类型
				var content = getStr(sp[5]);//码内容
				// 添加条码
				LodopToZPLConverter.addPrintBarcode(top, left, width, height, code_type, content);
			} else if (str.indexOf("LODOP.ADD_PRINT_BARCODEA(") != -1){
				var newStr = str.substring(25, str.length - 1);//"[device_code]","19.23mm","36.87mm","9.79mm","9.79mm","QRCode","123456789012"
				var sp = newStr.split(",");
				var top = getNum(sp[1]);//上边距
				var left = getNum(sp[2]);//左边距
				var width = getNum(sp[3]);//宽度
				var height = getNum(sp[4]);//高度
				var code_type = getStr(sp[5]);//条码类型
				var content = getStr(sp[6]);//码内容
				// 添加二维码
				LodopToZPLConverter.addPrintBarcode(top, left, width, height, code_type, content);
			} else if (str.indexOf("LODOP.SEND_PRINT_RAWDATA(") != -1){//原始指令
				var newStr = str.substring(25, str.length - 1);//"^XA^RFW,H,,,A^FDC3998F218DCB4EBF99A1EFA0^FS^XZ"
				var rfidInstruct = getStr(newStr);
				// 添加二维码
				LodopToZPLConverter.addRawdata(rfidInstruct);
			}
		}
		// 3. 生成ZPL代码
		var zplCode = LodopToZPLConverter.generateZPL();
		console.log("生成的ZPL指令:\n", zplCode);
		// 4. 发送指令到打印机进行打印
		this.selected_device.send(zplCode, undefined, function(error){
			alert("发送打印机异常:" + error);
		});
	}
});//Ext.apply
Ext.apply(LodopToZPLConverter, {
	
	dpi: 203,
	
	pageWidth: 0,
	
	pageHeight: 0,
	
	zplCommands: [],
	
	//显示预览界面
	init: function(dpi) {
		this.dpi = dpi;
	},
	/**
   * mm转dots（打印机单位）
   * px转dots
   */
  toDots: function(mm,is_mm) {
	if (is_mm) {//mm转dots
		return Math.round((mm / 25.4) * this.dpi);
	} else {//px转dots
		return Math.round(mm * (this.dpi / 96));
	}
  },
  /**
   * 转义ZPL特殊字符
   */
  escapeZPL: function(str) {
    return str.replace(/[\^~\\]/g, function(match) {
	  var replacementMap = {
		'^': '^22',
		'~': '^7E',
		'\\': '^5C'
	  };
	  return replacementMap[match];
	});
  },
  /**
   * 初始化打印任务
   */
  printInit: function(taskName) {
    this.zplCommands = ['^XA','^CI28', '^CW1,E:SIMSUN.TTF', '^LS0', '^PQ1,0,1,Y'];
	
    if (taskName) {
      this.zplCommands.push('^LH0,0^JN"' + this.escapeZPL(taskName) + '"');
    }
  },
  /**
   * 设置页面尺寸
   */
  setPrintPageSize: function(orient, width, height) {
    this.pageWidth = this.toDots(parseFloat(width), width.indexOf('mm') >= 0);
    this.pageHeight = this.toDots(parseFloat(height), height.indexOf('mm') >= 0);
    this.zplCommands.push("^PW" + this.pageWidth, "^LL" + this.pageHeight);
  },
  /**
   * 添加文本
   */
  addPrintText: function(top, left, width, height, content, styles) {
    var x = this.toDots(parseFloat(left), left.indexOf('mm') >= 0);
    var y = this.toDots(parseFloat(top), top.indexOf('mm') >= 0);
    var h = this.toDots(parseFloat(height), height.indexOf('mm') >= 0);
    
	var fontCmd = '^A1N'; // 默认字体
	if (styles.font) {
	  fontCmd = "^A" + styles.font;
	} else if (styles.bold) {
	  fontCmd = '^A1B'; // 加粗
	}

	this.zplCommands.push(
	  "^FO" + x + "," + y,
	  fontCmd + "," + h + "," + h,
	  "^FD" + this.escapeZPL(content) + "^FS"
	);
  },
  /**
   * 添加条码
   */
  addPrintBarcode: function(top, left, width, height, type, value) {
    var x = this.toDots(parseFloat(left), left.indexOf('mm') >= 0);
    var y = this.toDots(parseFloat(top), top.indexOf('mm') >= 0);
	var w = this.toDots(parseFloat(width), width.indexOf('mm') >= 0);
    var h = this.toDots(parseFloat(height), height.indexOf('mm') >= 0);
    
	var barcodeCmd;
	switch (type.toUpperCase()) {
	  case '128A':
	  case '128B':
	  case '128C':
		this.zplCommands.push("^BY2,3," + h);
		barcodeCmd = "^BCN,,Y,N,N";
		break;
	  case 'QRCODE':
		var side_len = (w < h) ? w : h;
		barcodeCmd = '^BQR,2,' + parseInt(side_len / this.toDots(1.78, true));
		value = 'MA,' + value;
		break;
	  case 'EAN13':
		barcodeCmd = "^BER," + h + ",Y,N,N";
		break;
	  default: // CODE39
		barcodeCmd = "^B3R," + h + ",Y,N,N";
	}

	this.zplCommands.push(
	  "^FO" + x + "," + y,
	  barcodeCmd,
	  "^FD" + value + "^FS"
	);
  },
  /**
   * 添加线条(direction:1-横向,2-纵向)
   */
  addPrintShape: function(top, left, across_len, vertical_len, thickness) {
	  var x = this.toDots(parseFloat(left), left.indexOf('mm') >= 0);
	  var y = this.toDots(parseFloat(top), top.indexOf('mm') >= 0);
      var w = this.toDots(parseFloat(across_len), (across_len == 0 || across_len.indexOf('mm') >= 0));
	  var h = this.toDots(parseFloat(vertical_len), (vertical_len == 0 || vertical_len.indexOf('mm') >= 0));
	  var t = this.toDots(parseFloat(thickness), (thickness == 0 || thickness.indexOf('mm') >= 0));
	  this.zplCommands.push(
		"^FO" + x + "," + y + "^GB" + w + "," + h + "," + t + "^FS"
	  );
  },
  /**
   * 添加写RFID指令
   */
  addRFID: function(data) {
	  this.zplCommands.push(
		  "^RFW,H,,,A",
		  "^FD" + data + "^FS"
		);
  },
   /**
   * 添加打印机原始指令
   */
  addRawdata: function(rawdata) {
	  this.zplCommands.push(rawdata);
  },
  /**
   * 生成最终ZPL代码
   */
  generateZPL: function() {
    return this.zplCommands.concat(['^XZ']).join('\n');
  }
});

})();
