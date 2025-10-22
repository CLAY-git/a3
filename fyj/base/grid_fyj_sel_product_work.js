Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'货品编码', width:149, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:166, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:158, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_product_type',type:'string'}},
	{col:{header:'库存单位', width:70, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_store_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_base_product_cfg__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_type_code',type:'string'}},
	{col:{header:'是否采购入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_pur_check',type:'string'}},
	{col:{header:'是否生产入库检验', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_base_product_cfg__fyj_work_check',type:'string'}},
	{col:{header:'生产质检方案', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_work_case_name',type:'string'}},
	{col:{header:'是否委外入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_entrust_check',type:'string'}},
	{col:{header:'自制', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_is_work',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_type_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_product_id',type:'string'}},
	{col:{header:'生产质检方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_work_case_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_route__fyj_route_id',type:'string'}},
	{col:{header:'工艺编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_route__fyj_route_code',type:'string'}},
	{col:{header:'工艺名称', width:100, sortable:true}, field:{name:'fyj_process_route__fyj_route_name',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_product_work'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}