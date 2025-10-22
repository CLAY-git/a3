Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'单号', width:137, sortable:true}, field:{name:'fyj_sales_list__fyj_out_code',type:'string'}},
	{col:{header:'客户地址', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_list__fyj_customer_address',type:'string'}},
	{col:{header:'货品编码', width:133, sortable:true}, field:{name:'fyj_sales_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:177, sortable:true}, field:{name:'fyj_sales_list__fyj_product_name',type:'string'}},
	{col:{header:'仓库', width:145, sortable:true}, field:{name:'fyj_sales_list__fyj_house_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_list__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_list__fyj_out_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_list__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_list__fyj_money',type:'float'}},
	{col:{header:'批号', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_list__fyj_batch_code',type:'string'}},
	{col:{header:'类型', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_list__fyj_list_type',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_list__fyj_order_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_list__fyj_product_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_list__fyj_house_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_list__fyj_order_id',type:'string'}},
	{col:{header:'出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_list__fyj_out_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_list__fyj_list_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sales_order_back'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}