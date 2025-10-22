Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'入库单号', width:129, sortable:true}, field:{name:'fyj_process_entrust_in__fyj_in_code',type:'string'}},
	{col:{header:'供应商名称', width:142, sortable:true}, field:{name:'fyj_process_entrust_in__fyj_supplier_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_process_entrust_in__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:139, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:145, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:119, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:128, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:53, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_unit',type:'string'}},
	{col:{header:'工序编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_process_code',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_process_name',type:'string'}},
	{col:{header:'委外单号', width:139, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_order_code',type:'string'}},
	{col:{header:'入库数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_in_det__fyj_in_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_in_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_in_det__fyj_money',type:'float'}},
	{col:{header:'质检入库数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_in_det__fyj_quality_num',type:'float'}},
	{col:{header:'备注', width:175, sortable:true}, field:{name:'fyj_process_entrust_in_det__fyj_det_memo',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_product_id',type:'string'}},
	{col:{header:'委外订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_order_det_id',type:'string'}},
	{col:{header:'质检单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_quality_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_in_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_process_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_det_id',type:'string'}},
	{col:{header:'委外订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_in_det__fyj_order_id',type:'string'}},
	{col:{header:'未收款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_in_det__fyj_not_money',type:'float'}},
	{col:{header:'已收款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_in_det__fyj_yet_money',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_process_entrust_in_det_qry'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}