Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'委外单号', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_order_code',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_entrust_order_imp__fyj_edit_date',type:'date'}},
	{col:{header:'经手人工号', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_sales_usercode',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_product_code',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_supplier_code',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_memo',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_entrust_order_imp__fyj_delivery_date',type:'date'}},
	{col:{header:'委外数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_imp__fyj_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_imp__fyj_price',type:'float'}},
	{col:{header:'委外状态', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_entrust_state',type:'string'}},
	{col:{header:'物料出库状态', width:100, sortable:true}, field:{name:'fyj_entrust_order_imp__fyj_out_state',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_entrust_order_imp__fyj_imp_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_entrust_order_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}