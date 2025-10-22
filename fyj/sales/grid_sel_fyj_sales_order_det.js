Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'订单状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_det__fyj_sales_state',type:'string'}},
	{col:{header:'订单号', width:146, sortable:true}, field:{name:'fyj_sales_order__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:140, sortable:true}, field:{name:'fyj_sales_order__fyj_customer_name',type:'string'}},
	{col:{header:'客户订单号', width:100, sortable:true}, field:{name:'fyj_sales_order__fyj_customer_order',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_sales_order__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:137, sortable:true}, field:{name:'fyj_sales_order_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:144, sortable:true}, field:{name:'fyj_sales_order_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_sales_order_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_sales_order_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_sales_order_det__fyj_unit',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_order_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_price',type:'float'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_det__fyj_det_memo',type:'string'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_money',type:'float'}},
	{col:{header:'已出货数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_yet_num',type:'float'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order__fyj_customer_code',type:'string'}},
	{col:{header:'未出货数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_not_num',type:'float'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'默认仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_det__fyj_house_name',type:'string'}},
	{col:{header:'完结日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order_det__fyj_finish_date',type:'date'}},
	{col:{header:'未下生产数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_not_work_num',type:'float'}},
	{col:{header:'已下生产数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_det__fyj_yet_work_num',type:'float'}},
	{col:{header:'不计库存', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_det__fyj_not_store',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_det__fyj_is_plan',type:'string'}},
	{col:{header:'默认仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_house_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_det_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_det__fyj_order_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_customer_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sel_fyj_sales_order_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}