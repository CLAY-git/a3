Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'入库单号', width:125, sortable:true}, field:{name:'fyj_product_in__fyj_in_code',type:'string'}},
	{col:{header:'仓库', width:116, sortable:true}, field:{name:'fyj_product_in__fyj_house_name',type:'string'}},
	{col:{header:'货品编码', width:150, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:204, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:121, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:124, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:54, sortable:true}, field:{name:'fyj_product_in_det__fyj_unit',type:'string'}},
	{col:{header:'生产单号', width:155, sortable:true}, field:{name:'fyj_product_in_det__fyj_work_code',type:'string'}},
	{col:{header:'入库数量', width:94, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_in_num',type:'float'}},
	{col:{header:'入库库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_location_code',type:'string'}},
	{col:{header:'单价', width:80, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:81, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_money',type:'float'}},
	{col:{header:'批号', width:111, sortable:true}, field:{name:'fyj_product_in_det__fyj_batch_code',type:'string'}},
	{col:{header:'入库库位名称', width:133, sortable:true}, field:{name:'fyj_product_in_det__fyj_location_name',type:'string'}},
	{col:{header:'批号管理', width:91, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:88, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:93, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:90, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_in_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:80, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:156, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_in_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:143, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_in_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:235, sortable:true}, field:{name:'fyj_product_in_det__fyj_det_memo',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_in_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_product_id',type:'string'}},
	{col:{header:'入库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_location_id',type:'string'}},
	{col:{header:'来源单据明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_src_det_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_src_id',type:'string'}},
	{col:{header:'是否从销售来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__is_sales',type:'string'}},
	{col:{header:'批号选择', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_batch_select',type:'string'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_work_id',type:'string'}},
	{col:{header:'来源清单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_list_id',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_is_plan',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_in_det__fyj_store_unit',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_in_follow'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}