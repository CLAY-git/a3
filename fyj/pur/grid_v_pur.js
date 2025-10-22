Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_supplier_main = Jxstar.findComboData('fyj_supplier_main');

	var cols = [
	{col:{header:'类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_supplier_main
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_supplier_main[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_supplier_main.length; i++) {
				if (Datafyj_supplier_main[i][0] == value)
					return Datafyj_supplier_main[i][1];
			}
		}}, field:{name:'v_pur__account_type',type:'string'}},
	{col:{header:'入库单号', width:147, sortable:true}, field:{name:'v_pur__fyj_in_code',type:'string'}},
	{col:{header:'供应商名称', width:148, sortable:true}, field:{name:'v_pur__fyj_supplier_name',type:'string'}},
	{col:{header:'送货单号', width:143, sortable:true}, field:{name:'v_pur__fyj_send_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_pur__fyj_house_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_pur__fyj_sales_user',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'v_pur__fyj_supplier_code',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur__fyj_total_money',type:'float'}},
	{col:{header:'已付款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur__fyj_yet_money',type:'float'}},
	{col:{header:'未付款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_pur__fyj_not_money',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_pur__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'v_pur__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_pur__fyj_edit_date',type:'date'}},
	{col:{header:'备注', width:183, sortable:true}, field:{name:'v_pur__fyj_memo',type:'string'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_pur__fyj_audit_date',type:'date'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur__fyj_edit_deptid',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur__fyj_supplier_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur__fyj_in_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur__fyj_house_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pur__fyj_edit_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_pur'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_in_id = record.get('v_pur__fyj_in_id');
     var order_type = record.get('v_pur__account_type');
     var type = '';
     if(order_type == '1'){
         type = '14';
     }else if (order_type == '2'){
         type = '19';
     }else if (order_type == '3'){
         type = '12';
     }else if (order_type == '4'){
         type = '15';
     }else if (order_type == '5'){
         type = '13';
     }else if (order_type == '6'){
         type = '20';
     }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \''+type+'\',\''+fyj_in_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_pur__fyj_in_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}