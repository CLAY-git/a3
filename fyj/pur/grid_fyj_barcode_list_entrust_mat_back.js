Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'委外状态', width:79, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_entrust_state',type:'string'}},
	{col:{header:'生产单号', width:141, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_work_code',type:'string'}},
	{col:{header:'订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_process_entrust_list__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_customer_order',type:'string'}},
	{col:{header:'订单数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_list__fyj_order_num',type:'float'}},
	{col:{header:'货品编码', width:133, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:133, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:45, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_unit',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_list__fyj_work_num',type:'float'}},
	{col:{header:'工序编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_process_code',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_process_name',type:'string'}},
	{col:{header:'默认供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_supplier_code',type:'string'}},
	{col:{header:'默认供应商', width:100, sortable:true}, field:{name:'fyj_process_entrust_list__fyj_supplier_name',type:'string'}},
	{col:{header:'委外单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_list__fyj_entrust_price',type:'float'}},
	{col:{header:'委外数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_list__fyj_entrust_num',type:'float'}},
	{col:{header:'已委外数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_list__fyj_yet_num',type:'float'}},
	{col:{header:'未委外数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_list__fyj_not_num',type:'float'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_product_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_process_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_list_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_order_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_order_det_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_customer_id',type:'string'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_work_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_sales_userid',type:'string'}},
	{col:{header:'默认供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_list__fyj_supplier_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_process_entrust_list'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}