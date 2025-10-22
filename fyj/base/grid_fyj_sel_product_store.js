Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:131, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:135, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_type',type:'string'}},
	{col:{header:'主单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_unit',type:'string'}},
	{col:{header:'多单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_is_multiunit',type:'string'}},
	{col:{header:'采购单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_pur_unit',type:'string'}},
	{col:{header:'销售单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_sales_unit',type:'string'}},
	{col:{header:'库存单位', width:66, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_store_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_type_code',type:'string'}},
	{col:{header:'序列号方案', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_coderule',type:'string'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_product_barcode',type:'string'}},
	{col:{header:'货品图片', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_product_img',type:'string'}},
	{col:{header:'品牌', width:100, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_brand',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_cfg__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_sn',type:'string'}},
	{col:{header:'库存上限', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_cfg__fyj_upper_limit',type:'int'}},
	{col:{header:'库存下限', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_cfg__fyj_lower_limit',type:'int'}},
	{col:{header:'最近进价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product_cfg__fyj_last_price',type:'int'}},
	{col:{header:'默认供应商', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_provider',type:'string'}},
	{col:{header:'默认仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_house',type:'string'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_product_cfg__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_edit_dept',type:'string'}},
	{col:{header:'默认供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_provider_code',type:'string'}},
	{col:{header:'默认仓库编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_house_code',type:'string'}},
	{col:{header:'方案编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_rule_code',type:'string'}},
	{col:{header:'是否采购入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_pur_check',type:'string'}},
	{col:{header:'是否生产入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_work_check',type:'string'}},
	{col:{header:'是否委外入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_entrust_check',type:'string'}},
	{col:{header:'不计库存？', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_not_store',type:'string'}},
	{col:{header:'采购单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_cfg__fyj_pur_price',type:'float'}},
	{col:{header:'默认供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_provider_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_product_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_type_id',type:'string'}},
	{col:{header:'默认仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_house_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部们id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_edit_deptid',type:'string'}},
	{col:{header:'序列号方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_coderule_id',type:'string'}},
	{col:{header:'出库单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product_cfg__fyj_out_price',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_product_store'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}