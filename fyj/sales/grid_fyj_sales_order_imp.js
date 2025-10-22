Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'订单号', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_order_code',type:'string'}},
	{col:{header:'单据日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order_imp__fyj_edit_date',type:'date'}},
	{col:{header:'客户编码', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_customer_code',type:'string'}},
	{col:{header:'业务员工号', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_sales_usercode',type:'string'}},
	{col:{header:'客户订单号', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_customer_order',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_product_code',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_unit',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_imp__fyj_order_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_imp__fyj_price',type:'float'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_memo',type:'string'}},
	{col:{header:'是否导入', width:100, sortable:true}, field:{name:'fyj_sales_order_imp__fyj_is_imp',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order_imp__fyj_delivery_date',type:'date'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_sales_order_imp__fyj_imp_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sales_order_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}