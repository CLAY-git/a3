Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*货品编码', width:151, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_product_pick_apply_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_product_pick_apply_det', combo, 'node_fyj_product_pick_apply_det_editgrid');
			}}
		})}, field:{name:'fyj_product_pick_apply_det__fyj_product_code',type:'string'}},
	{col:{header:'*货品名称', width:245, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:150, name:'fyj_product_pick_apply_det__fyj_product_name', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_product_pick_apply_det', combo, 'node_fyj_product_pick_apply_det_editgrid');
			}}
		})}, field:{name:'fyj_product_pick_apply_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:142, sortable:true}, field:{name:'fyj_product_pick_apply_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_pick_apply_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:68, sortable:true, editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_product_pick_apply_det__fyj_unit',type:'string'}},
	{col:{header:'仓库可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_house_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*拣货数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_apply_det__fyj_pick_num',type:'float'}},
	{col:{header:'单价', width:151, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_apply_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:142, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_apply_det__fyj_money',type:'float'}},
	{col:{header:'备注', width:254, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_pick_apply_det__fyj_det_memo',type:'string'}},
	{col:{header:'申请单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_apply_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_det_id',type:'string'}},
	{col:{header:'来源单据明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_src_det_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_src_id',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_use_shelf',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_use_batch',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_apply_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_store_unit',type:'string'}},
	{col:{header:'是否采购入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_pur_check',type:'string'}},
	{col:{header:'是否委外入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_entrust_check',type:'string'}},
	{col:{header:'不计库存', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_not_store',type:'string'}},
	{col:{header:'是否生产入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_work_check',type:'string'}},
	{col:{header:'换算率', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_apply_det__fyj_conversion_rate',type:'float'}},
	{col:{header:'分类编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_type_code',type:'string'}},
	{col:{header:'分类名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_type_name',type:'string'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_product_barcode',type:'string'}},
	{col:{header:'包装条码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_unit_barcode',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_is_plan',type:'string'}},
	{col:{header:'分类id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_apply_det__fyj_type_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_pick_apply_det'
	};
	
	
	config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    
    grid.on('afteredit',function(e){
        if(e.field =='fyj_product_pick_apply_det__fyj_pick_num'|| e.field == 'fyj_product_pick_apply_det__fyj_product_code' || e.field == 'fyj_product_pick_apply_det__fyj_product_name'){
            var fyj_pick_num = e.record.get('fyj_product_pick_apply_det__fyj_pick_num')//拣货数量
            var fyj_price = e.record.get('fyj_product_pick_apply_det__fyj_price')//单价
			if (!fyj_pick_num || fyj_pick_num.length <= 0||parseFloat(fyj_pick_num) <= 0) {
				e.record.set('fyj_product_pick_apply_det__fyj_pick_num', '0');
				fyj_pick_num = e.record.get('fyj_product_pick_apply_det__fyj_pick_num'); //采购数量
			}
			e.record.set('fyj_product_pick_apply_det__fyj_money',parseFloat(fyj_pick_num)*parseFloat(fyj_price));
        }
    });
    
    
    event.on('beforecreate2', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_src_id=pf.get('fyj_product_pick_apply__fyj_src_id');
		if(fyj_src_id!=null&&fyj_src_id.length>0){
            JxHint.alert(jx.project.tip107);//此单据为从来源单据导入，不能新增
            return false
        }
        return true;
    });
     event.on('beforeimport', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var fyj_src_id=pf.get('fyj_product_pick_apply__fyj_src_id');
		if(fyj_src_id!=null&&fyj_src_id.length>0){
            JxHint.alert(jx.project.tip107);//此单据为从来源单据导入，不能新增
            return false
        }
        return true;
    });
}
		
	return new Jxstar.GridNode(config);
}