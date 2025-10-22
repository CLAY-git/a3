Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'是否走计划', width:100, sortable:true, hidden:true}, field:{name:'v_house_use_store__fyj_is_plan',type:'string'}},
	{col:{header:'货品编码', width:126, sortable:true}, field:{name:'v_house_use_store__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:147, sortable:true}, field:{name:'v_house_use_store__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:186, sortable:true, hidden:true}, field:{name:'v_house_use_store__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:201, sortable:true, hidden:true}, field:{name:'v_house_use_store__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:67, sortable:true, hidden:true}, field:{name:'v_house_use_store__fyj_unit',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'v_house_use_store__fyj_house_name',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, hidden:true}, field:{name:'v_house_use_store__fyj_house_id',type:'string'}},
	{col:{header:'可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_house_use_store__fyj_use_num',type:'float'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_house_use_store__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_house_use_store__fyj_store_id',type:'string'}},
	{col:{header:'采购单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_pur_unit',type:'string'}},
	{col:{header:'销售单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_sales_unit',type:'string'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_store_unit',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_cfg__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_sn',type:'string'}},
	{col:{header:'不计库存？', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_not_store',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_house_use_store_sel'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}