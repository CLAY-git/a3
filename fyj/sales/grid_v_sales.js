Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_customer_account = Jxstar.findComboData('fyj_customer_account');

	var cols = [
	{col:{header:'类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_customer_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_customer_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_customer_account.length; i++) {
				if (Datafyj_customer_account[i][0] == value)
					return Datafyj_customer_account[i][1];
			}
		}}, field:{name:'v_sales__account_type',type:'string'}},
	{col:{header:'出库单号', width:144, sortable:true}, field:{name:'v_sales__fyj_out_code',type:'string'}},
	{col:{header:'客户名称', width:211, sortable:true}, field:{name:'v_sales__fyj_customer_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_sales__fyj_sales_user',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales__fyj_total_money',type:'float'}},
	{col:{header:'未收款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales__fyj_not_money',type:'float'}},
	{col:{header:'已收款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales__fyj_yet_money',type:'float'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_sales__fyj_house_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_sales__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_sales__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:94, sortable:true}, field:{name:'v_sales__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:251, sortable:true}, field:{name:'v_sales__fyj_memo',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'v_sales__fyj_customer_code',type:'string'}},
	{col:{header:'客户地址', width:100, sortable:true, hidden:true}, field:{name:'v_sales__fyj_customer_address',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales__fyj_edit_userid',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales__fyj_customer_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales__fyj_edit_deptid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales__fyj_out_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales__fyj_house_id',type:'string'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_sales__fyj_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_sales'
	};
	
	
	var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_out_id = record.get('v_sales__fyj_out_id');
     var type = record.get('v_sales__account_type');
    if(type == '1'){
        type = '3';
    }else if(type == '2'){
        type = '4';
    }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showAllOrder( \''+type+'\',\''+fyj_out_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_sales__fyj_out_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}
}
		
	return new Jxstar.GridNode(config);
}