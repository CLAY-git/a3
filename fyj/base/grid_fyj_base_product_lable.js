Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:169, sortable:true}, field:{name:'v_fyj_base_product_lable__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:193, sortable:true}, field:{name:'v_fyj_base_product_lable__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:169, sortable:true}, field:{name:'v_fyj_base_product_lable__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:132, sortable:true}, field:{name:'v_fyj_base_product_lable__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'v_fyj_base_product_lable__fyj_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'v_fyj_base_product_lable__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_type_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_fyj_base_product_lable__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_use_sn',type:'string'}},
	{col:{header:'扫描数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_base_product_lable__num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_list_id',type:'string'}},
	{col:{header:'标签内容', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_base_product_lable__fyj_sn_code',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_base_product_lable'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}