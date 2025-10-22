Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'出库单号', width:126, sortable:true}, field:{name:'fyj_product_out__fyj_out_code',type:'string'}},
	{col:{header:'仓库', width:115, sortable:true}, field:{name:'fyj_product_out__fyj_house_name',type:'string'}},
	{col:{header:'货品编码', width:133, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:135, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:122, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:150, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:68, sortable:true}, field:{name:'fyj_product_out_det__fyj_unit',type:'string'}},
	{col:{header:'订单号', width:158, sortable:true}, field:{name:'fyj_product_out_det__fyj_order_code',type:'string'}},
	{col:{header:'出库数量', width:87, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_out_num',type:'float'}},
	{col:{header:'单价', width:78, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_price',type:'float'}},
	{col:{header:'出库金额', width:86, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_money',type:'float'}},
	{col:{header:'出库库位编码', width:147, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_location_code',type:'string'}},
	{col:{header:'批号', width:134, sortable:true}, field:{name:'fyj_product_out_det__fyj_batch_code',type:'string'}},
	{col:{header:'出库库位名称', width:135, sortable:true}, field:{name:'fyj_product_out_det__fyj_location_name',type:'string'}},
	{col:{header:'批号管理', width:112, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:110, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_use_sn',type:'string'}},
	{col:{header:'是否对账', width:115, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_is_account',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_det_id',type:'string'}},
	{col:{header:'出库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_location_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_order_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_product_id',type:'string'}},
	{col:{header:'出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_out_id',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_out_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_out_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:265, sortable:true}, field:{name:'fyj_product_out_det__fyj_det_memo',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_out_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'是否从销售来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__is_sales',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_store_unit',type:'string'}},
	{col:{header:'批号选择', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_batch_select',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_is_plan',type:'string'}},
	{col:{header:'库存单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_store_price',type:'float'}},
	{col:{header:'库存金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_store_money',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_out_follow'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}