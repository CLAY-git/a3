Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_water_type = Jxstar.findComboData('fyj_water_type');

	var cols = [
	{col:{header:'流水类型', width:78, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_water_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_water_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_water_type.length; i++) {
				if (Datafyj_water_type[i][0] == value)
					return Datafyj_water_type[i][1];
			}
		}}, field:{name:'fyj_barcode_log__fyj_log_type',type:'string'}},
	{col:{header:'流水日期', width:158, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_barcode_log__fyj_log_date',type:'date'}},
	{col:{header:'序列号', width:122, sortable:true}, field:{name:'fyj_barcode_list__fyj_sn_code',type:'string'}},
	{col:{header:'来源单据号', width:132, sortable:true}, field:{name:'fyj_barcode_log__fyj_src_code',type:'string'}},
	{col:{header:'货品编码', width:124, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:145, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:47, sortable:true}, field:{name:'fyj_barcode_list__fyj_unit',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_barcode_log__fyj_house_name',type:'string'}},
	{col:{header:'批次号', width:100, sortable:true}, field:{name:'fyj_barcode_list__fyj_batch_code',type:'string'}},
	{col:{header:'库位', width:100, sortable:true}, field:{name:'fyj_barcode_log__fyj_location_name',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_invalid_date',type:'date'}},
	{col:{header:'交易方', width:100, sortable:true}, field:{name:'fyj_barcode_log__fyj_trader_name',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_barcode_list__fyj_type_name',type:'string'}},
	{col:{header:'入库日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_in_date',type:'date'}},
	{col:{header:'出库日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_out_date',type:'date'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_log_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_log__fyj_src_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_type_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_barcode_list_log'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}