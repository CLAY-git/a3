Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_product_type',type:'string'}},
	{col:{header:'主单位', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_unit',type:'string'}},
	{col:{header:'多单位', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_is_multiunit',type:'string'}},
	{col:{header:'采购单位', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_pur_unit',type:'string'}},
	{col:{header:'销售单位', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_sales_unit',type:'string'}},
	{col:{header:'库存单位', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_store_unit',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_type_code',type:'string'}},
	{col:{header:'品牌', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_brand',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_imp__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_use_sn',type:'string'}},
	{col:{header:'库存上限', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_imp__fyj_upper_limit',type:'int'}},
	{col:{header:'库存下限', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_imp__fyj_lower_limit',type:'int'}},
	{col:{header:'最近进价', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_imp__fyj_last_price',type:'int'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_memo',type:'string'}},
	{col:{header:'默认供应商编码', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_provider_code',type:'string'}},
	{col:{header:'默认仓库编码', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_house_code',type:'string'}},
	{col:{header:'方案编码', width:100, sortable:true}, field:{name:'fyj_base_product_imp__fyj_rule_code',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_base_product_imp__fyj_imp_id',type:'string'}},
	{col:{header:'采购质检方案编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_pur_case_code',type:'string'}},
	{col:{header:'是否生产入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_work_check',type:'string'}},
	{col:{header:'生产质检方案编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_work_case_code',type:'string'}},
	{col:{header:'是否委外入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_entrust_check',type:'string'}},
	{col:{header:'委外质检方案编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_entrust_case_code',type:'string'}},
	{col:{header:'外购', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_is_pur',type:'string'}},
	{col:{header:'自制', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_is_work',type:'string'}},
	{col:{header:'委外', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_is_entrust',type:'string'}},
	{col:{header:'是否采购入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_pur_check',type:'string'}},
	{col:{header:'预留字段1', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_reserved_field_text1',type:'string'}},
	{col:{header:'预留字段2', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_reserved_field_text2',type:'string'}},
	{col:{header:'预留字段3', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_reserved_field_text3',type:'string'}},
	{col:{header:'预留字段4', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_reserved_field_text4',type:'string'}},
	{col:{header:'预留字段5', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_imp__fyj_reserved_field_text5',type:'string'}},
	{col:{header:'预留字段6', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_imp__fyj_reserved_field_num1',type:'float'}},
	{col:{header:'预留字段7', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_imp__fyj_reserved_field_num2',type:'float'}},
	{col:{header:'预留字段8', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_imp__fyj_reserved_field_num3',type:'float'}},
	{col:{header:'预留字段9', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_imp__fyj_reserved_field_num4',type:'float'}},
	{col:{header:'预留字段10', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_imp__fyj_reserved_field_num5',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_base_product_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}