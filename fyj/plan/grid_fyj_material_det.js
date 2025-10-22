Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序号', width:100, sortable:true}, field:{name:'fyj_material_det__fyj_seq_no',type:'string'}},
	{col:{header:'订单号', width:123, sortable:true}, field:{name:'fyj_material_det__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:124, sortable:true}, field:{name:'fyj_material_det__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_material_det__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_material_det__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_material_det__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:100, sortable:true}, field:{name:'fyj_material_det__fyj_customer_order',type:'string'}},
	{col:{header:'订单货品编码', width:134, sortable:true}, field:{name:'fyj_material_det__fyj_product_code',type:'string'}},
	{col:{header:'订单货品名称', width:155, sortable:true}, field:{name:'fyj_material_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:121, sortable:true}, field:{name:'fyj_material_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:134, sortable:true}, field:{name:'fyj_material_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:42, sortable:true}, field:{name:'fyj_material_det__fyj_unit',type:'string'}},
	{col:{header:'物料编码', width:128, sortable:true}, field:{name:'fyj_material_det__fyj_material_code',type:'string'}},
	{col:{header:'物料名称', width:147, sortable:true}, field:{name:'fyj_material_det__fyj_material_name',type:'string'}},
	{col:{header:'物料型号', width:118, sortable:true}, field:{name:'fyj_material_det__fyj_material_size',type:'string'}},
	{col:{header:'物料规格', width:128, sortable:true}, field:{name:'fyj_material_det__fyj_material_type',type:'string'}},
	{col:{header:'物料单位', width:67, sortable:true}, field:{name:'fyj_material_det__fyj_material_unit',type:'string'}},
	{col:{header:'需求数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_det__fyj_need_num',type:'float'}},
	{col:{header:'耗损数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_det__fyj_loss_num',type:'float'}},
	{col:{header:'含耗损总量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_det__fyj_total_num',type:'float'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_det__fyj_sales_userid',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_src_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_order_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_product_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_order_id',type:'string'}},
	{col:{header:'计划单id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_plan_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_det__fyj_customer_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_det_id',type:'string'}},
	{col:{header:'物料id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_material_det__fyj_material_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_material_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}