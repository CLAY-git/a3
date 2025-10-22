Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*货品编码', width:129, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_entrust_order_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_entrust_order_det', combo, 'node_fyj_entrust_order_det_editgrid');
			}}
		})}, field:{name:'fyj_entrust_order_det__fyj_product_code',type:'string'}},
	{col:{header:'*货品名称', width:187, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:150, name:'fyj_entrust_order_det__fyj_product_name', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_entrust_order_det', combo, 'node_fyj_entrust_order_det_editgrid');
			}}
		})}, field:{name:'fyj_entrust_order_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:166, sortable:true}, field:{name:'fyj_entrust_order_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:155, sortable:true}, field:{name:'fyj_entrust_order_det__fyj_product_type',type:'string'}},
	{col:{header:'*单位', width:46, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_product_unit_det", "layoutPage":"", "sourceField":"fyj_base_product_unit_det.fyj_type_unit;", "targetField":"fyj_entrust_order_det.fyj_unit;", "whereSql":"fyj_base_product_unit_det.fyj_product_id = ?", "whereValue":"[fyj_entrust_order_det__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_entrust_order_det.fyj_unit"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_entrust_order_det_editgrid');
			}
		})}, field:{name:'fyj_entrust_order_det__fyj_unit',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*委外数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_money',type:'float'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_entrust_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'委外id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_det__fyj_order_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_det__fyj_src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order_det__fyj_product_id',type:'string'}},
	{col:{header:'已入库数量', width:100, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_yet_num',type:'float'}},
	{col:{header:'未入库数量', width:100, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_not_num',type:'float'}},
	{col:{header:'委外状态', width:100, sortable:true, hidden:true, defaultval:'1'}, field:{name:'fyj_entrust_order_det__fyj_entrust_state',type:'string'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_not_money',type:'float'}},
	{col:{header:'备注', width:182, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_entrust_order_det__fyj_det_memo',type:'string'}},
	{col:{header:'换算率', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order_det__fyj_conversion_rate',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_entrust_order_det'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_entrust_order_det__fyj_num'||e.field == 'fyj_entrust_order_det__fyj_price'||e.field == 'fyj_entrust_order_det__fyj_product_code'||e.field == 'fyj_entrust_order_det__fyj_product_name') {
            var fyj_num = e.record.get('fyj_entrust_order_det__fyj_num'); //入库数量
			var fyj_price = e.record.get('fyj_entrust_order_det__fyj_price'); //单价
			if (!fyj_num || fyj_num.length <= 0||parseFloat(fyj_num) <= 0) {
				e.record.set('fyj_entrust_order_det__fyj_num', '0');
				fyj_num = e.record.get('fyj_entrust_order_det__fyj_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_entrust_order_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_entrust_order_det__fyj_price'); //采购数量
			}
			e.record.set('fyj_entrust_order_det__fyj_not_num', fyj_num);
			e.record.set('fyj_entrust_order_det__fyj_money', parseFloat(fyj_num) * parseFloat(fyj_price));
        }
    });
    
    event.on('beforecreate', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var delivery_date =  pf.get('fyj_entrust_order__fyj_delivery_date');        
		if(delivery_date!=null||delivery_date.length>0){
            record.set('fyj_entrust_order_det__fyj_delivery_date', delivery_date);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}