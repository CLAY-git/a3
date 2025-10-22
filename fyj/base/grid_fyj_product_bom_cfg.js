Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'单号', width:100, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_bom_code',type:'string'}},
	{col:{header:'父件货品编码', width:100, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_product_code_f',type:'string'}},
	{col:{header:'默认BOM', width:124, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_is_default',type:'string'}},
	{col:{header:'版本号', width:100, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_version_no',type:'string'}},
	{col:{header:'子件货品编码', width:100, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_product_code_c',type:'string'}},
	{col:{header:'需求数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_bom_cfg__fyj_need_num',type:'float'}},
	{col:{header:'损耗率%', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_bom_cfg__fyj_less_rate',type:'float'}},
	{col:{header:'子件bom编码', width:104, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_bom_code_c',type:'string'}},
	{col:{header:'备注', width:314, sortable:true}, field:{name:'fyj_product_bom_cfg__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom_cfg__fyj_imp_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_bom_cfg'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}