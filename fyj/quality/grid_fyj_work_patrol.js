Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_quality_result = Jxstar.findComboData('fyj_quality_result');

	var cols = [
	{col:{header:'状态', width:70, sortable:true, align:'center',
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
		}}, field:{name:'fyj_work_patrol__fyj_auditing',type:'string'}},
	{col:{header:'检验结果', width:82, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_quality_result
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_quality_result[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_quality_result.length; i++) {
				if (Datafyj_quality_result[i][0] == value)
					return Datafyj_quality_result[i][1];
			}
		}}, field:{name:'fyj_work_patrol__fyj_quality_result',type:'string'}},
	{col:{header:'巡检单号', width:137, sortable:true}, field:{name:'fyj_work_patrol__fyj_patrol_code',type:'string'}},
	{col:{header:'生产单号', width:132, sortable:true}, field:{name:'fyj_work_patrol__fyj_work_code',type:'string'}},
	{col:{header:'货品编码', width:130, sortable:true}, field:{name:'fyj_work_patrol__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:141, sortable:true}, field:{name:'fyj_work_patrol__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:142, sortable:true}, field:{name:'fyj_work_patrol__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:155, sortable:true}, field:{name:'fyj_work_patrol__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:41, sortable:true}, field:{name:'fyj_work_patrol__fyj_unit',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_work_num',type:'float'}},
	{col:{header:'生产部门', width:100, sortable:true}, field:{name:'fyj_work_patrol__fyj_product_dept',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_work_patrol__fyj_process_name',type:'string'}},
	{col:{header:'巡检人', width:100, sortable:true}, field:{name:'fyj_work_patrol__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_work_patrol__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_patrol__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_work_patrol__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:158, sortable:true}, field:{name:'fyj_work_patrol__fyj_memo',type:'string'}},
	{col:{header:'订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_patrol__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_patrol__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_patrol__fyj_customer_code',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_patrol__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_patrol__fyj_customer_order',type:'string'}},
	{col:{header:'订单数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_order_num',type:'float'}},
	{col:{header:'工序编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_patrol__fyj_process_code',type:'string'}},
	{col:{header:'质检数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_quality_num',type:'float'}},
	{col:{header:'合格数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_pass_num',type:'float'}},
	{col:{header:'不良数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_rejects_num',type:'float'}},
	{col:{header:'良品率(%)', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_pass_rate',type:'float'}},
	{col:{header:'不良率(%)', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_patrol__fyj_rejects_rate',type:'float'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_order_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_process_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_product_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_edit_deptid',type:'string'}},
	{col:{header:'生产部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_product_deptid',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_order_det_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_customer_id',type:'string'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_work_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_patrol_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_edit_userid',type:'string'}},
	{col:{header:'巡检人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_patrol__fyj_sales_userid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_patrol__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_patrol__fyj_modify_date',type:'date'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_work_patrol__fyj_before_audit_date',type:'date'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_work_patrol__fyj_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_patrol'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_work_id = record.get('fyj_work_patrol__fyj_work_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'7\',\''+fyj_work_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_patrol__fyj_work_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}