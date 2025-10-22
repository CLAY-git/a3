Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datacode_type = Jxstar.findComboData('code_type');

	var cols = [
	{col:{header:'标签类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datacode_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datacode_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datacode_type.length; i++) {
				if (Datacode_type[i][0] == value)
					return Datacode_type[i][1];
			}
		}}, field:{name:'v_lable_all__code_type',type:'string'}},
	{col:{header:'标签内容', width:184, sortable:true}, field:{name:'v_lable_all__fyj_sn_code',type:'string'}},
	{col:{header:'货品编码', width:158, sortable:true}, field:{name:'v_lable_all__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:163, sortable:true}, field:{name:'v_lable_all__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:161, sortable:true}, field:{name:'v_lable_all__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_lable_all__fyj_product_type',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_type_name',type:'string'}},
	{col:{header:'单位', width:39, sortable:true}, field:{name:'v_lable_all__fyj_unit',type:'string'}},
	{col:{header:'批次号', width:100, sortable:true}, field:{name:'v_lable_all__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_lable_all__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_lable_all__fyj_invalid_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'v_lable_all__fyj_location_name',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_lable_all__fyj_house_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_type_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_lable_all__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_use_sn',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_lable_all__fyj_list_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_lable_all__fyj_location_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_lable_all__fyj_house_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_lable_all__fyj_product_id',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_lable_all__fyj_store_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_lable_all__fyj_type_id',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_lable_all__num',type:'float'}},
	{col:{header:'库存状态', width:100, sortable:true, hidden:true}, field:{name:'v_lable_all__fyj_store_state',type:'string'}},
	{col:{header:'采购单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_lable_all__fyj_pur_price',type:'float'}},
	{col:{header:'是否多单位', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_lable_all__fyj_is_multiunit',type:'float'}},
	{col:{header:'出库单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_lable_all__fyj_out_price',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_lable_all'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}