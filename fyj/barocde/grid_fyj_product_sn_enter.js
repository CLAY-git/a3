Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_product_sn_enter__fyj_auditing',type:'string'}},
	{col:{header:'单号', width:149, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_enter_code',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:147, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:166, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:151, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:189, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:50, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_unit',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_batch_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_sn_enter__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:245, sortable:true}, field:{name:'fyj_product_sn_enter__fyj_memo',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_sn_enter__fyj_modify_date',type:'date'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_sn_enter__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_sn_enter__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_sn_enter__fyj_invalid_date',type:'date'}},
	{col:{header:'批号选择', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_batch_select',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_edit_deptid',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_modify_userid',type:'string'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_enter_id',type:'string'}},
	{col:{header:'生成序列号数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_sn_enter__fyj_sn_num',type:'int'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_sn_enter__fyj_product_id',type:'string'}},
	{col:{header:'是否生成RFID标签', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_sn_enter__fyj_use_rfid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_sn_enter'
	};
	
	
	﻿
		
	return new Jxstar.GridNode(config);
}